/**
 * Cloudflare Workers API for RESTful Table Operations
 * 
 * Endpoints:
 * - GET    /api/tables/{table}       - List records
 * - GET    /api/tables/{table}/{id}  - Get single record
 * - POST   /api/tables/{table}       - Create record
 * - PUT    /api/tables/{table}/{id}  - Update record (full)
 * - PATCH  /api/tables/{table}/{id}  - Update record (partial)
 * - DELETE /api/tables/{table}/{id}  - Delete record (soft delete)
 */

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// Handle OPTIONS request (CORS preflight)
function handleOptions() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders
  });
}

// Validate table name
const VALID_TABLES = ['portfolio', 'instagram', 'announcements', 'contact_inquiries', 'blog'];

function isValidTable(table) {
  return VALID_TABLES.includes(table);
}

// Generate UUID v4
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export async function onRequest(context) {
  const { request, env, params } = context;
  
  // Handle OPTIONS
  if (request.method === 'OPTIONS') {
    return handleOptions();
  }
  
  const table = params.table;
  const id = params.id;
  
  // Validate table name
  if (!isValidTable(table)) {
    return new Response(JSON.stringify({ error: 'Invalid table name' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
  
  try {
    // GET - List records
    if (request.method === 'GET' && !id) {
      return await listRecords(env, table, request.url);
    }
    
    // GET - Single record
    if (request.method === 'GET' && id) {
      return await getRecord(env, table, id);
    }
    
    // POST - Create record
    if (request.method === 'POST') {
      const body = await request.json();
      return await createRecord(env, table, body);
    }
    
    // PUT - Full update
    if (request.method === 'PUT' && id) {
      const body = await request.json();
      return await updateRecord(env, table, id, body, false);
    }
    
    // PATCH - Partial update
    if (request.method === 'PATCH' && id) {
      const body = await request.json();
      return await updateRecord(env, table, id, body, true);
    }
    
    // DELETE - Soft delete
    if (request.method === 'DELETE' && id) {
      return await deleteRecord(env, table, id);
    }
    
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
    
  } catch (error) {
    console.error('API Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

// List records with pagination
async function listRecords(env, table, url) {
  const urlObj = new URL(url);
  const page = parseInt(urlObj.searchParams.get('page')) || 1;
  const limit = Math.min(parseInt(urlObj.searchParams.get('limit')) || 100, 100);
  const sort = urlObj.searchParams.get('sort') || '-created_at';
  const search = urlObj.searchParams.get('search') || '';
  
  const offset = (page - 1) * limit;
  
  // Parse sort (- for DESC, + or nothing for ASC)
  let sortField = sort;
  let sortOrder = 'ASC';
  if (sort.startsWith('-')) {
    sortField = sort.substring(1);
    sortOrder = 'DESC';
  } else if (sort.startsWith('+')) {
    sortField = sort.substring(1);
  }
  
  // Build query
  let query = `SELECT * FROM ${table} WHERE deleted = 0`;
  const params = [];
  
  // Add search (if supported)
  if (search) {
    query += ` AND (title LIKE ? OR description LIKE ?)`;
    params.push(`%${search}%`, `%${search}%`);
  }
  
  // Add sorting
  query += ` ORDER BY ${sortField} ${sortOrder}`;
  
  // Add pagination
  query += ` LIMIT ? OFFSET ?`;
  params.push(limit, offset);
  
  // Execute query
  const stmt = env.DB.prepare(query).bind(...params);
  const { results } = await stmt.all();
  
  // Get total count
  const countQuery = `SELECT COUNT(*) as total FROM ${table} WHERE deleted = 0`;
  const { results: countResults } = await env.DB.prepare(countQuery).all();
  const total = countResults[0].total;
  
  return new Response(JSON.stringify({
    data: results,
    total,
    page,
    limit,
    table
  }), {
    status: 200,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  });
}

// Get single record
async function getRecord(env, table, id) {
  const query = `SELECT * FROM ${table} WHERE id = ? AND deleted = 0`;
  const stmt = env.DB.prepare(query).bind(id);
  const result = await stmt.first();
  
  if (!result) {
    return new Response(JSON.stringify({ error: 'Record not found' }), {
      status: 404,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
  
  return new Response(JSON.stringify(result), {
    status: 200,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  });
}

// Create record
async function createRecord(env, table, data) {
  const now = Date.now();
  const id = generateUUID();
  
  // Add system fields
  const record = {
    id,
    ...data,
    created_at: now,
    updated_at: now,
    deleted: 0
  };
  
  // Build INSERT query dynamically
  const fields = Object.keys(record);
  const placeholders = fields.map(() => '?').join(', ');
  const values = fields.map(field => {
    const value = record[field];
    // Handle JSON serialization
    if (typeof value === 'object' && value !== null) {
      return JSON.stringify(value);
    }
    return value;
  });
  
  const query = `INSERT INTO ${table} (${fields.join(', ')}) VALUES (${placeholders})`;
  
  try {
    const stmt = env.DB.prepare(query).bind(...values);
    await stmt.run();
    
    return new Response(JSON.stringify(record), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Create error:', error);
    return new Response(JSON.stringify({ error: 'Failed to create record', details: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

// Update record
async function updateRecord(env, table, id, data, isPartial) {
  const now = Date.now();
  
  // Get existing record if partial update
  let existingRecord = {};
  if (isPartial) {
    const stmt = env.DB.prepare(`SELECT * FROM ${table} WHERE id = ?`).bind(id);
    existingRecord = await stmt.first();
    if (!existingRecord) {
      return new Response(JSON.stringify({ error: 'Record not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  }
  
  // Merge data
  const record = isPartial ? { ...existingRecord, ...data } : data;
  record.updated_at = now;
  
  // Build UPDATE query
  const fields = Object.keys(record).filter(f => f !== 'id' && f !== 'created_at');
  const setClause = fields.map(f => `${f} = ?`).join(', ');
  const values = fields.map(field => {
    const value = record[field];
    if (typeof value === 'object' && value !== null) {
      return JSON.stringify(value);
    }
    return value;
  });
  
  const query = `UPDATE ${table} SET ${setClause} WHERE id = ?`;
  values.push(id);
  
  try {
    const stmt = env.DB.prepare(query).bind(...values);
    await stmt.run();
    
    return new Response(JSON.stringify({ ...record, id }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Update error:', error);
    return new Response(JSON.stringify({ error: 'Failed to update record', details: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

// Delete record (soft delete)
async function deleteRecord(env, table, id) {
  const now = Date.now();
  const query = `UPDATE ${table} SET deleted = 1, updated_at = ? WHERE id = ?`;
  
  try {
    const stmt = env.DB.prepare(query).bind(now, id);
    await stmt.run();
    
    return new Response(null, {
      status: 204,
      headers: corsHeaders
    });
  } catch (error) {
    console.error('Delete error:', error);
    return new Response(JSON.stringify({ error: 'Failed to delete record', details: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}
