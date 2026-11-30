type OverViewTabProps = {
  overview: string;
  director?: string;
  creators?: string;
  genres: { id: number; name: string }[];
  runtime?: number;
  seasons?: number;
  languages: { english_name: string }[];
  status: string;
  releaseDate: string;
  voteCount: number;
};

function getRunTime(runtime?: number): string {
  if (!runtime) return " ";
  const hours = (runtime / 60).toFixed();
  const minutes = runtime % 60;

  return `${hours}h ${minutes}m`;
}
function getFullDate(releaseDate: string): string {
  const date = new Date(releaseDate);
  const day = date.getDate();
  const monthNumber = date.getMonth();
  const year = date.getFullYear();
  let month: string = "";
  switch (monthNumber) {
    case 0:
      month = "Jan";
      break;
    case 1:
      month = "Feb";
      break;
    case 2:
      month = "Mar";
      break;
    case 3:
      month = "Apr";
      break;
    case 4:
      month = "May";
      break;
    case 5:
      month = "Jun";
      break;
    case 6:
      month = "Jul";
      break;
    case 7:
      month = "Aug";
      break;
    case 8:
      month = "Sep";
      break;
    case 9:
      month = "Oct";
      break;
    case 10:
      month = "Nov";
      break;
    case 11:
      month = "Dec";
      break;
  }
  return `${month} ${day}, ${year}`;
}
function getVotecount(voteCount: number): string {
  // votes in thousands
  const votes = voteCount / 1000;
  return `${votes >= 1 ? `${votes.toFixed()}K+` : voteCount}`;
}

export default function OverviewTab({
  overview,
  director,
  creators,
  genres,
  runtime,
  seasons,
  languages,
  status,
  releaseDate,
  voteCount,
}: OverViewTabProps) {
  const runTime = getRunTime(runtime);
  const fullDate = getFullDate(releaseDate);
  const votes = getVotecount(voteCount);

  return (
    <article className="flex flex-col lg:flex-row items-start gap-8">
      {/* Overview */}
      <div className="flex-1 lg:flex-2 text-muted-foreground">{overview}</div>

      {/* Details */}
      <table className="flex-1">
        <tbody>
          {/* Movie Director */}
          {director && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">Director</td>
              <td className="pb-6 text-muted-foreground">{director}</td>
            </tr>
          )}
          {/* Series Creators */}
          {creators && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">Creators</td>
              <td className="pb-6 text-muted-foreground">{creators}</td>
            </tr>
          )}
          <tr>
            <td className="pb-6 text-muted-foreground/60">Genres</td>
            <td className="pb-6 text-muted-foreground">
              {genres.map((genre) => `${genre.name}`).join(", ")}
            </td>
          </tr>
          {runtime && (
            <tr>
              <td className="pb-6 text-muted-foreground/60">Runtime</td>
              <td className="pb-6 text-muted-foreground">{runTime}</td>
            </tr>
          )}
          {seasons && (
            <tr>
              <td className="pb-6 text-muted-foreground/60">Seasons</td>
              <td className="pb-6 text-muted-foreground">{seasons}</td>
            </tr>
          )}
          <tr>
            <td className="pb-6 text-muted-foreground/60">Language</td>
            <td className="pb-6 text-muted-foreground">
              {languages[0].english_name}
            </td>
          </tr>
          <tr>
            <td className="pb-6 text-muted-foreground/60">Status</td>
            <td className="pb-6 text-muted-foreground">{status}</td>
          </tr>
          <tr>
            <td className="pb-6 text-muted-foreground/60">Release Date</td>
            <td className="pb-6 text-muted-foreground">{fullDate}</td>
          </tr>
          <tr>
            <td className="pb-6 text-muted-foreground/60">Votes</td>
            <td className="pb-6 text-muted-foreground">{votes}</td>
          </tr>
        </tbody>
      </table>
    </article>
  );
}
