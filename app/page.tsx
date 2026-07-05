export default function Home() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      padding: '4rem 2rem',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>n8n Hosting</h1>
      <p style={{ fontSize: '1.25rem', color: '#666', marginBottom: '2rem' }}>
        Official hosting configurations for <a href="https://n8n.io" style={{ color: '#007bff' }}>n8n</a> — the workflow automation platform.
      </p>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Available Configurations</h2>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Kubernetes (Helm Chart)</h3>
          <p style={{ marginBottom: '0.5rem' }}>The official n8n Helm chart for production Kubernetes deployments.</p>
          <pre style={{ 
            background: '#f5f5f5', 
            padding: '1rem', 
            borderRadius: '4px',
            overflow: 'auto'
          }}>
            <code>helm install n8n oci://ghcr.io/n8n-io/n8n-helm-chart/n8n --version 1.0.0 -f my-values.yaml</code>
          </pre>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Docker Compose</h3>
          <ul style={{ paddingLeft: '1.5rem' }}>
            <li>n8n + PostgreSQL</li>
            <li>n8n + PostgreSQL + Redis + worker (queue mode)</li>
            <li>n8n behind SSL reverse proxy in subfolder</li>
            <li>n8n with Caddy reverse proxy</li>
          </ul>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Kubernetes (Raw Manifests)</h3>
          <p>Raw Kubernetes manifest examples for cloud provider tutorials (AWS, Azure, GCP).</p>
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Resources</h2>
        <ul style={{ paddingLeft: '1.5rem' }}>
          <li><a href="https://docs.n8n.io/" style={{ color: '#007bff' }}>n8n Documentation</a></li>
          <li><a href="https://docs.n8n.io/hosting/" style={{ color: '#007bff' }}>Self-hosting Guides</a></li>
          <li><a href="https://community.n8n.io/" style={{ color: '#007bff' }}>Community Forum</a></li>
          <li><a href="https://github.com/lucky13823/n8n-hosting" style={{ color: '#007bff' }}>GitHub Repository</a></li>
        </ul>
      </section>
    </main>
  );
}
