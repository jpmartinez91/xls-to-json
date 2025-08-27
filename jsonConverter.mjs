import * as fs from 'fs';
import msgpack5 from 'msgpack5';

const jsonFilePath = './archivo.json';
const msgpackFilePath = './output.msgpack';

const msgpack = msgpack5();

const jsonData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf8'));

const msgpackData = msgpack.encode(jsonData);

fs.writeFileSync(msgpackFilePath, msgpackData);
