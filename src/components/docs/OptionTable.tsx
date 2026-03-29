import type { CommandOption } from "@/types";

export function OptionTable({ options }: { options: CommandOption[] }) {
  if (options.length === 0) return null;

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-elevated">
            <th className="px-4 py-3 font-medium text-text-muted">Option</th>
            <th className="px-4 py-3 font-medium text-text-muted">Alias</th>
            <th className="px-4 py-3 font-medium text-text-muted">Type</th>
            <th className="px-4 py-3 font-medium text-text-muted">Default</th>
            <th className="px-4 py-3 font-medium text-text-muted">Description</th>
          </tr>
        </thead>
        <tbody>
          {options.map((opt) => (
            <tr key={opt.name} className="border-b border-border last:border-b-0">
              <td className="px-4 py-3">
                <code className="text-accent">{opt.name}</code>
              </td>
              <td className="px-4 py-3">
                <code className="text-text-subtle">{opt.alias}</code>
              </td>
              <td className="px-4 py-3 text-text-muted">{opt.type}</td>
              <td className="px-4 py-3">
                <code className="text-text-subtle">{opt.default}</code>
              </td>
              <td className="px-4 py-3 text-text-muted">{opt.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
