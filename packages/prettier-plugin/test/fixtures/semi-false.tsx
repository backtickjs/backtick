import { cs } from "@backtickjs/core";

export const element = cs`<p id="detail-id">{${id}}</p>`;
export const selfClosing = cs`<$Table />`;
export const argument = toHtml(cs`<$Table />`);
export const multiLine = cs`(<$View style={{ padding: 24 }}><$Text>Hi {$name}</$Text><$Text>A second line long enough to break</$Text></$View>)`;
export const arrow = cs`(props: { id: string }) => <p>{props.id}</p>`;
export const array = cs`[1, 2].map((n) => n * 2)`;
export const guardInBody = cs`() => { const x = 1; (x as any).y(); return x }`;
