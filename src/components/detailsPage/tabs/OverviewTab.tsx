import useOpen from "../../../hooks/useOpen";

type OverViewTabProps = {
  overview: string;
  overviewDetails: {
    label: string;
    value: string | number | null;
  }[];
};

export default function OverviewTab({
  overview,
  overviewDetails,
}: OverViewTabProps) {
  const { isOpen, handleClick } = useOpen();

  return (
    <article className="flex flex-col lg:flex-row items-start gap-8">
      {/* Overview */}
      <div className="flex-1 lg:flex-2 text-muted-foreground">
        <p onClick={handleClick} className={`${!isOpen && "line-clamp-8"}`}>
          {overview}
        </p>
      </div>

      {/* Details */}
      <table className="flex-1">
        <tbody>
          {overviewDetails.map((detail, index) => (
            <>
              {detail.value && (
                <tr key={detail.label + index}>
                  <td className="pb-6 pr-14 text-muted-foreground/60">
                    {detail.label}
                  </td>
                  <td className="pb-6 text-muted-foreground">{detail.value}</td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </article>
  );
}
