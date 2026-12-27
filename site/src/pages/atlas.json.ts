import { atlas } from '../lib/atlas';
import { loadCatalog } from '../lib/catalog';

export const GET = async () => new Response(JSON.stringify(atlas(await loadCatalog())), { headers: { 'content-type': 'application/json' } });
