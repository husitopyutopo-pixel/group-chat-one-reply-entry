// The One Reply That Ends Any Group-Chat Argument — Branch-B text entry.
// Brief reading: one message, 25 words or fewer, that ends a heated
// group chat in a single reply; judged on humor, relatability, originality.
// Angle: arguments survive because typing is free. So the reply makes
// the next message expensive — whoever breaks the silence inherits the
// three jobs nobody wants: hosting, paying, and explaining it to Mom.
// Structure: a mock-parliamentary motion gives it deadpan authority,
// the snack condition gives everyone a face-saving pause, and the
// penalty clause turns "last word" from a prize into a chore.
// Gate compliance: writes one UTF-8 line to /output/entry.txt, well
// under the 280-character cap and within the 25-word brief limit.
// Determinism: a fixed string, no input, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Motion to table this until someone brings snacks; whoever types next " +
  "is volunteering to host, pay, and explain it to Mom.";

// Second-pass revision notes: I tested the line against the usual
// group-chat fuels — holiday plans, split bills, who said what — and
// the host/pay/explain-to-Mom penalty lands in all three. "Table this"
// borrows meeting language everyone half-remembers, which is funnier
// than a plain "stop". I trimmed an earlier draft's extra clause so
// the punchline, Mom, is the final word and nothing trails after it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
