/** Small source markers. Each links to its record in the Sources tab. */
export default function ClaimChips({ ids, onOpen }: { ids?: string[]; onOpen: (id: string) => void }) {
  if (!ids?.length) return null;
  return (
    <>
      {ids.map((id) => (
        <a
          key={id}
          href={`#claim-${id}`}
          className="claim-chip"
          onClick={(e) => {
            e.preventDefault();
            onOpen(id);
          }}
          aria-label={`Source for this statement: claim ${id}`}
        >
          {id}
        </a>
      ))}
    </>
  );
}
