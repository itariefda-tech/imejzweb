import path from "node:path";
import { Client } from "basic-ftp";

const host = process.env.FTP_HOST || "202.10.43.21";
const user = process.env.FTP_USER;
const password = process.env.FTP_PASS;
const port = Number(process.env.FTP_PORT || 21);
const remoteDir = process.env.FTP_REMOTE_DIR || "/public_html";
const secure = process.env.FTP_SECURE === "true";

if (!user || !password) {
  console.error(
    "Error: Set FTP_USER dan FTP_PASS terlebih dahulu sebelum menjalankan deploy."
  );
  process.exit(1);
}

async function deploy() {
  const client = new Client();
  client.ftp.verbose = false;

  try {
    console.log(`Menghubungkan ke FTP ${host}:${port} sebagai ${user}...`);
    await client.access({
      host,
      port,
      user,
      password,
      secure,
      secureOptions: { rejectUnauthorized: false },
    });

    console.log(`Memastikan direktori target: ${remoteDir}`);
    await client.ensureDir(remoteDir);

    const localOutDir = path.join(process.cwd(), "out");
    console.log(`Mengunggah isi ${localOutDir} ke ${remoteDir}...`);
    await client.uploadFromDir(localOutDir, remoteDir);

    console.log("Deploy selesai! Website sudah terunggah ke cPanel.");
  } catch (err) {
    console.error("Deploy FTP gagal:", err);
    process.exit(1);
  } finally {
    client.close();
  }
}

deploy();
