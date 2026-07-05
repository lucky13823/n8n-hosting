export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>n8n Hosting</h1>
      <p>Official hosting configurations for <a href="https://n8n.io" target="_blank" rel="noopener noreferrer">n8n</a> -- the workflow automation platform.</p>
      
      <h2>Kubernetes (Helm Chart)</h2>
      <p>The official n8n Helm chart for production Kubernetes deployments.</p>
      <pre style={{ background: '#f4f4f4', padding: '1rem', borderRadius: '4px', overflow: 'auto' }}>
        <code>helm install n8n oci://ghcr.io/n8n-io/n8n-helm-chart/n8n --version 1.0.0 -f my-values.yaml</code>
      </pre>
      <p>See the <a href="https://github.com/n8n-io/n8n-hosting/tree/main/charts/n8n">chart README</a> for full documentation.</p>

      <h2>Docker Compose</h2>
      <ul>
        <li><a href="https://github.com/n8n-io/n8n-hosting/tree/main/docker-compose/withPostgres">docker-compose/withPostgres</a> - n8n + PostgreSQL</li>
        <li><a href="https://github.com/n8n-io/n8n-hosting/tree/main/docker-compose/withPostgresAndWorker">docker-compose/withPostgresAndWorker</a> - n8n + PostgreSQL + Redis + worker (queue mode)</li>
        <li><a href="https://github.com/n8n-io/n8n-hosting/tree/main/docker-compose/subfolderWithSSL">docker-compose/subfolderWithSSL</a> - n8n behind SSL reverse proxy in subfolder</li>
        <li><a href="https://github.com/n8n-io/n8n-hosting/tree/main/docker-caddy">docker-caddy</a> - n8n with Caddy reverse proxy</li>
      </ul>

      <h2>Kubernetes (Raw Manifests)</h2>
      <p>See <a href="https://github.com/n8n-io/n8n-hosting/tree/main/kubernetes">kubernetes/</a> for raw Kubernetes manifest examples.</p>

      <h2>Documentation</h2>
      <ul>
        <li><a href="https://docs.n8n.io/">n8n docs</a></li>
        <li><a href="https://docs.n8n.io/hosting/">Self-hosting guides</a></li>
        <li><a href="https://community.n8n.io/">Community forum</a></li>
      </ul>
    </main>
  );
}
