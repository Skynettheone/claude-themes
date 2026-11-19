import { themes } from "../lib/catalog";
export function GET() {
  return Response.json(themes.map(({ description, ...card }) => card));
}
