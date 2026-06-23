/**
 * Minimal contract used by the copied IntegrationConnectionCard. The full app2
 * composable talks to the API; the static demo only needs the row shape.
 */
export interface ConnectionsDirectoryItem {
  slug: string;
  name: string;
  is_active: boolean;
  categories: string[];
  logo_file?: string;
  connection_id?: string;
}
