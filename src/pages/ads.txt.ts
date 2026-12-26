export function GET() {
  const id = import.meta.env.PUBLIC_ADSENSE_CLIENT_ID;
  const ok = id && id !== 'ca-pub-0000000000000000';
  return new Response(ok ? `google.com, ${id.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n` : '# Set PUBLIC_ADSENSE_CLIENT_ID to publish your AdSense line\n');
}
