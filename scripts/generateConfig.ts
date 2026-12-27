import type { SchemaObj } from 'convict';
import { schema } from '../src/config.ts';

type Node = SchemaObj | { [key: string]: Node };

function isSetting(node: Node): node is SchemaObj {
  return 'default' in node;
}

function flatten(node: Node): SchemaObj[] {
  return isSetting(node) ? [node] : Object.values(node).flatMap(flatten);
}

function describeFormat({ format }: SchemaObj): string {
  if (typeof format === 'function') {
    return format.name;
  }
  return Array.isArray(format) ? format.join(', ') : (format as string);
}

const rows = flatten(schema as Node)
  .filter(({ env }) => env)
  .map((setting) => `| ${setting.env} | ${setting.default} | ${describeFormat(setting)} | ${setting.doc} |`);

console.log(['| ENV variable | Default value | Format | Description |', '| --- | --- | --- | --- |', ...rows].join('\n'));
