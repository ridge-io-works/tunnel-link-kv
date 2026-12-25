import net from "node:net";
const dryRun = process.argv.includes("-n");
const sock = process.argv.find((a) => a.startsWith("/")) ?? "/tmp/ssh-tunnel.sock";
if (dryRun) {
  console.log(`mode=dry-run\nsocket=${sock}`);
  process.exit(0);
}
const client = net.createConnection(sock, () => {
  console.log(`socket=${sock}\nstatus=connected`);
  client.end();
});