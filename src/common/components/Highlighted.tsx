/**
 * Renders dictionary copy whose keywords are wrapped in `**…**`: the marked words stand out in ink and
 * semibold against the softer body colour. Only that marker is parsed; the rest is plain text.
 */
export const Highlighted = ({ text }: { text: string }) => {
  // Splitting on a capturing group puts the marked words at the odd indexes.
  return text
    .split(/\*\*(.+?)\*\*/)
    .map((part, index) =>
      index % 2 === 1 ? (
        <strong key={index} className="font-semibold text-ink">
          {part}
        </strong>
      ) : (
        part
      ),
    );
};
