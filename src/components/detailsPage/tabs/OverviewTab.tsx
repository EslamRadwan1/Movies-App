import useOpen from "../../../hooks/useOpen";

type OverViewTabProps = {
  overview: string;
  director?: string;
  creators?: string;
  genres?: { id: number; name: string }[];
  runtime?: number;
  seasons?: number;
  languages?: { english_name: string }[];
  status?: string;
  releaseDate?: string;
  voteCount?: number;
  department?: string;
  birthday?: string | null;
  deathday?: string | null;
  gender?: number;
  place_of_birth?: string | null;
  popularity?: number;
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
  department,
  birthday,
  deathday,
  gender,
  place_of_birth,
  popularity,
}: OverViewTabProps) {
  const { isOpen, handleClick } = useOpen();
  const runTime = getRunTime(runtime);
  const fullDate = getFullDate(releaseDate || "");
  const votes = getVotecount(voteCount || 0);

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
          {genres && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">Genres</td>
              <td className="pb-6 text-muted-foreground">
                {genres.map((genre) => `${genre.name}`).join(", ")}
              </td>
            </tr>
          )}
          {(runtime || runtime === 0) && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">Runtime</td>
              <td className="pb-6 text-muted-foreground">{runTime}</td>
            </tr>
          )}
          {(seasons || seasons === 0) && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">Seasons</td>
              <td className="pb-6 text-muted-foreground">{seasons}</td>
            </tr>
          )}
          {languages && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">Language</td>
              <td className="pb-6 text-muted-foreground">
                {languages[0].english_name}
              </td>
            </tr>
          )}
          {status && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">Status</td>
              <td className="pb-6 text-muted-foreground">{status}</td>
            </tr>
          )}
          {releaseDate && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">
                Release Date
              </td>
              <td className="pb-6 text-muted-foreground">{fullDate}</td>
            </tr>
          )}
          {(voteCount || voteCount === 0) && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">Votes</td>
              <td className="pb-6 text-muted-foreground">{votes}</td>
            </tr>
          )}
          {department && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">
                Department
              </td>
              <td className="pb-6 text-muted-foreground">{department}</td>
            </tr>
          )}
          {birthday && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">Birthday</td>
              <td className="pb-6 text-muted-foreground">{birthday}</td>
            </tr>
          )}
          {deathday && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">Deathday</td>
              <td className="pb-6 text-muted-foreground">{deathday}</td>
            </tr>
          )}
          {(gender || gender === 0) && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">Gender</td>
              <td className="pb-6 text-muted-foreground">
                {gender === 1 ? "Female" : gender === 2 ? "Male" : "Unknown"}
              </td>
            </tr>
          )}
          {place_of_birth && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">
                Place of birth
              </td>
              <td className="pb-6 text-muted-foreground">{place_of_birth}</td>
            </tr>
          )}
          {(popularity || popularity === 0) && (
            <tr>
              <td className="pb-6 pr-14 text-muted-foreground/60">
                Popularity
              </td>
              <td className="pb-6 text-muted-foreground">
                {popularity.toFixed(1)}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </article>
  );
}
