import { mnemonicToPrivateKey, mnemonicNew } from "@ton/crypto";
import dotenv from "dotenv";

dotenv.config();

async function run() {

const mnemonic = process.env.MNEMONIC?.split("");
if (!mnemonic || mnemonic.lenght < 12) {
  throw new Error("Mnemonic không hợp lệ");
}

const keyPair = await mnemonicToPrivateKey(mnemonic);
}