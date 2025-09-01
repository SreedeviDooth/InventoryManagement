#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const https = require('https');

const API_URL = process.env.API_URL || 'http://localhost:3000';
const OUTPUT_DIR = path.join(__dirname, '../src/app/shared/api-client');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function fetchOpenAPISpec() {
  return new Promise((resolve, reject) => {
    const url = `${API_URL}/docs-json`;
    
    if (url.startsWith('https://')) {
      https.get(url, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => resolve(JSON.parse(data)));
      }).on('error', reject);
    } else {
      // For HTTP, we'll use a simple fetch approach
      const http = require('http');
      const urlObj = new URL(url);
      
      const options = {
        hostname: urlObj.hostname,
        port: urlObj.port || 80,
        path: urlObj.pathname,
        method: 'GET'
      };
      
      const req = http.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => resolve(JSON.parse(data)));
      });
      
      req.on('error', reject);
      req.end();
    }
  });
}

function generateTypeScriptTypes(openAPISpec) {
  const types = [];
  const enums = [];
  
  // Generate enums from OpenAPI spec
  if (openAPISpec.components && openAPISpec.components.schemas) {
    Object.entries(openAPISpec.components.schemas).forEach(([name, schema]) => {
      if (schema.enum) {
        enums.push(`export enum ${name} {
  ${schema.enum.map(val => `${val.toUpperCase()} = '${val}'`).join(',\n  ')}
}`);
      }
    });
  }
  
  // Generate interfaces from OpenAPI spec
  if (openAPISpec.components && openAPISpec.components.schemas) {
    Object.entries(openAPISpec.components.schemas).forEach(([name, schema]) => {
      if (schema.type === 'object' && schema.properties) {
        const properties = Object.entries(schema.properties).map(([propName, propSchema]) => {
          let type = 'any';
          let optional = '';
          
          if (propSchema.type === 'string') {
            type = 'string';
          } else if (propSchema.type === 'number' || propSchema.type === 'integer') {
            type = 'number';
          } else if (propSchema.type === 'boolean') {
            type = 'boolean';
          } else if (propSchema.type === 'array') {
            type = propSchema.items?.type === 'string' ? 'string[]' : 'any[]';
          } else if (propSchema.$ref) {
            const refName = propSchema.$ref.split('/').pop();
            type = refName;
          }
          
          if (!schema.required || !schema.required.includes(propName)) {
            optional = '?';
          }
          
          return `  ${propName}${optional}: ${type};`;
        }).join('\n');
        
        types.push(`export interface ${name} {
${properties}
}`);
      }
    });
  }
  
  return { types, enums };
}

function generateAPIClient(openAPISpec) {
  const paths = openAPISpec.paths || {};
  const operations = [];
  
  Object.entries(paths).forEach(([path, methods]) => {
    Object.entries(methods).forEach(([method, operation]) => {
      if (method === 'parameters') return;
      
      const operationId = operation.operationId || `${method}_${path.replace(/[^a-zA-Z0-9]/g, '_')}`;
      const summary = operation.summary || operation.description || '';
      
      operations.push(`
  /**
   * ${summary}
   * ${method.toUpperCase()} ${path}
   */
  ${operationId}(params?: any): Observable<any> {
    return this.http.${method}<\`${path}\`>(\`${path}\`, params);
  }`);
    });
  });
  
  return `import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class APIClient {
  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

${operations.join('')}
}`;
}

async function main() {
  try {
    console.log('🔍 Fetching OpenAPI specification...');
    const openAPISpec = await fetchOpenAPISpec();
    
    console.log('📝 Generating TypeScript types...');
    const { types, enums } = generateTypeScriptTypes(openAPISpec);
    
    console.log('🔧 Generating API client...');
    const apiClient = generateAPIClient(openAPISpec);
    
    // Write types file
    const typesFile = path.join(OUTPUT_DIR, 'types.ts');
    fs.writeFileSync(typesFile, `// Auto-generated from OpenAPI specification
// Generated on: ${new Date().toISOString()}

${enums.join('\n\n')}

${types.join('\n\n')}
`);
    
    // Write API client file
    const clientFile = path.join(OUTPUT_DIR, 'api-client.service.ts');
    fs.writeFileSync(clientFile, `// Auto-generated from OpenAPI specification
// Generated on: ${new Date().toISOString()}

${apiClient}
`);
    
    console.log('✅ API client generated successfully!');
    console.log(`📁 Types: ${typesFile}`);
    console.log(`📁 Client: ${clientFile}`);
    
  } catch (error) {
    console.error('❌ Error generating API client:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}








