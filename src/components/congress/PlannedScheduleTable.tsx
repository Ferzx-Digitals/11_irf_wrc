import { Fragment } from "react";

const columns = [
  "Start Time",
  "Finish Time",
  "Session Duration",
  "Session / Activity",
  "Description",
  "Speaker / Session leader",
  "Location",
];

type ScheduleVariant =
  | "registration"
  | "meal"
  | "plenary"
  | "workshop"
  | "meeting"
  | "field"
  | "free";

type ScheduleRow = {
  start?: string;
  finish?: string;
  duration?: string;
  activity: string;
  description?: string;
  speaker?: string;
  location?: string;
  variant?: ScheduleVariant;
  children?: ScheduleChildRow[];
};

type ScheduleChildRow = Omit<ScheduleRow, "start" | "finish" | "duration" | "children">;

type ScheduleDay = {
  title: string;
  rows: ScheduleRow[];
};

const scheduleDays: ScheduleDay[] = [
  {
    title: "Day 1: Monday 19 April 2027",
    rows: [
      {
        start: "8:00",
        finish: "17:00",
        activity: "Registration",
        description:
          "Registration will be open all day for participants arriving at different times of the day.",
        variant: "registration",
      },
      {
        start: "18:30",
        finish: "00:00",
        activity: "Moonlight Tour to Iguazu",
        variant: "field",
      },
    ],
  },
  {
    title: "Day 2: Tuesday 20 April 2027",
    rows: [
      {
        start: "8:00",
        finish: "8:15",
        duration: "15 mins",
        activity: "IRF International welcome",
        description: "International welcome",
        speaker: "Chris Galliers",
        location: "Main Plenary Hall",
        variant: "registration",
      },
      {
        start: "8:20",
        finish: "8:50",
        duration: "30 mins",
        activity: "Argentinian welcome",
        description: "Special Argentinian Opening",
        speaker: "SIGUNARA President and Argentinian Government Officials",
        location: "Main Plenary",
        variant: "registration",
      },
      {
        start: "8:55",
        finish: "9:10",
        duration: "15 mins",
        activity: "Orientation, safety and site rules",
        description: "Outline program / Safety procedures",
        speaker: "MC to facilitate",
        location: "Main Plenary",
        variant: "registration",
      },
      {
        start: "9:15",
        finish: "10:00",
        duration: "45 mins",
        activity: "WRC Opening and scene setting",
        description: "Introduction and scene setting",
        speaker: "TBC",
        location: "Main Plenary",
        variant: "registration",
      },
      {
        start: "10:00",
        finish: "10:15",
        duration: "15 mins",
        activity: "Coffee break",
        description: "TBC",
        variant: "meal",
      },
      {
        start: "10:20",
        finish: "10:50",
        duration: "30 mins",
        activity: "Plenary 1",
        description: "State of the Ranger, Ranger Charter and Ranger Recognition",
        speaker: "Chris Galliers, Jonathan Churcher, Monica Alvarez",
        location: "Main Plenary",
        variant: "plenary",
      },
      {
        start: "10:55",
        finish: "11:25",
        duration: "30 mins",
        activity: "Plenary 2",
        description: "Mental Health: A Changing Role for A Changing World",
        speaker: "Muhammad Ikbal Putera",
        location: "Main Plenary",
        variant: "plenary",
      },
      {
        start: "11:40",
        finish: "12:30",
        duration: "45 mins",
        activity: "Formal Flag Ceremony",
        description: "Formal uniform required",
        speaker: "MC to facilitate",
        location: "Anfiteatro del hito 3 fronteras",
        variant: "registration",
      },
      {
        start: "12:45",
        finish: "13:45",
        duration: "60 mins",
        activity: "Lunch break",
        location: "Designated dining area",
        variant: "meal",
      },
      {
        start: "14:00",
        finish: "16:30",
        duration: "90 mins",
        activity: "Workshops",
        description: "Delegates to go to one of six workshop locations.",
        children: [
          {
            activity: "Workshop 1: Mental Health",
            speaker: "Mark Caughlan, Amanda Dudgeon, Louise de Bruin, Francidete Ferreira",
            location: "200 PAX",
            variant: "workshop",
          },
          {
            activity: "Workshop 2: Technology",
            speaker: "Rohit Singh, Jordan Steward",
            location: "90 PAX",
            variant: "workshop",
          },
          {
            activity: "Workshop 3: Leadership",
            speaker: "Benson Kanyembo, Patrick Chisale, Abrhaham Njenga",
            location: "TBC",
            variant: "workshop",
          },
          {
            activity: "Workshop 4: Rangers in conflict zones",
            speaker: "Michael Grossmann, Alain Mukiranya",
            location: "30 PAX",
            variant: "workshop",
          },
          {
            activity: "Workshop 5: Female Rangers",
            speaker: "Edward Huitarau, Holly Budge, Hamera Aisha, Maria Garcia, Alexis Gjardo",
            location: "200 PAX\nFemale ranger working group",
            variant: "workshop",
          },
          {
            activity: "Workshop 6: Junior Rangers",
            speaker: "Zsofia Szekeres, Mario Schmid, Domtilah Wakesho, Monica Alvarez, Ryan Finchum",
            location: "40 PAX",
            variant: "workshop",
          },
        ],
        variant: "workshop",
      },
      {
        start: "16:30",
        finish: "17:00",
        duration: "30 mins",
        activity: "Coffee break",
        description: "TBC",
        variant: "meal",
      },
      {
        start: "17:15",
        finish: "19:30",
        duration: "135 mins",
        activity: "6 x Regional Meetings",
        description:
          "Delegates to attend their relevant regional meeting to discuss regional matters.",
        speaker: "6 x Regional Representatives to chair their regional meetings.",
        location:
          "Regional Meeting 1: Oceania\nRegional Meeting 2: Europe\nRegional Meeting 3: USA (North America)\nRegional Meeting 4: Asia\nRegional Meeting 5: Africa\nRegional Meeting 6: Central and South America",
        variant: "meeting",
      },
      {
        activity: "Evening free",
        variant: "free",
      },
    ],
  },
  {
    title: "Day 3: Wednesday 21 April 2027",
    rows: [
      {
        start: "7:00",
        finish: "7:45",
        duration: "45 mins",
        activity: "Breakfast",
        location: "Designated dining area",
        variant: "meal",
      },
      {
        start: "8:00",
        finish: "10:00",
        duration: "120 mins",
        activity: "IRF Annual General Meeting",
        description:
          "IRF AGM addressing previous years activities / finances and discuss agenda items.",
        speaker: "IRF Board",
        location: "Main plenary hall",
        variant: "meeting",
      },
      {
        start: "10:15",
        finish: "10:45",
        duration: "30 mins",
        activity: "Coffee break",
        description: "TBC",
        variant: "meal",
      },
      {
        start: "11:00",
        finish: "11:30",
        duration: "30 mins",
        activity: "Plenary 3",
        description: "Honouring Their Sacrifice, Supporting Their Families: The Power of Partnership",
        speaker: "Jennifer Mann, Louise de Bruin, Rohit Singh",
        location: "Main plenary hall",
        variant: "plenary",
      },
      {
        start: "11:45",
        finish: "12:15",
        duration: "30 mins",
        activity: "Plenary 4",
        description: "How Women and Technology Are Reshaping the Future of Conservation",
        speaker: "Holly Budge",
        location: "Main plenary hall",
        variant: "plenary",
      },
      {
        start: "12:30",
        finish: "13:00",
        duration: "30 mins",
        activity: "Plenary 5",
        description: "Experiences in the training and capacity development of rangers from a historical perspective and the process of developing a standardized minimum curriculum in Latin America",
        speaker: "Federación Latinoamericana de Guardaparques",
        location: "Main plenary hall",
        variant: "plenary",
      },
      {
        start: "13:00",
        finish: "14:00",
        duration: "60 mins",
        activity: "Lunch break",
        description: "TBC",
        variant: "meal",
      },
      {
        start: "14:30",
        finish: "16:00",
        duration: "90 mins",
        activity: "Workshops",
        description: "Delegates to go to one of six locations.",
        children: [
          {
            activity: "Workshop 7: Ranger Training",
            speaker: "Alice Peretie, Anthony Coe, Daniel Muoz, Federación Latinoamericana de Guardaparques (FLG)",
            location: "200 PAX",
            variant: "workshop",
          },
          {
            activity: "Workshop 8: Marine Rangers",
            speaker: "Aparicio Felipe Collaguazo Yaguachi, Nicolas Manterola, Donaxi Borjes Flores, Ronan Rivoal",
            location: "200 PAX",
            variant: "workshop",
          },
          {
            activity: "Workshop 9: Rangers and IPLC's",
            speaker: "Carly Quisenberry, Larissa Hale, Marco Antonio Arenas, Victor Salvatierra, Lillian Apaza Vargas, Katerine Palacio Ayala",
            location: "200 PAX",
            variant: "workshop",
          },
          {
            activity: "Workshop 10: Ranger Associations",
            speaker: "George Malolakis, Antuel Sanchez, Asociacion Uruguaya de Guardaparques",
            location: "90 PAX",
            variant: "workshop",
          },
          {
            activity: "Workshop 11: Legal Frameworks",
            speaker: "Federico Mira, Nicolas Ferrari, Asociacion Uruguaya de Guardaparques",
            location: "40 PAX",
            variant: "workshop",
          },
          {
            activity: "Workshop 12: Community Conservation",
            speaker: "David Mullins, Wendy Cliff, Sofia Nazar",
            location: "30 PAX",
            variant: "workshop",
          },
        ],
        variant: "workshop",
      },
      {
        start: "16:00",
        finish: "16:30",
        duration: "30 mins",
        activity: "Coffee break",
        description: "TBC",
        variant: "meal",
      },
      {
        start: "16:30",
        finish: "19:00",
        duration: "150 mins",
        activity: "Interactive sessions",
        description: "Delegates to go to one of six interactive sessions.",
        children: [
          {
            activity: "Interactive session 1: Emotionally healthy rangers",
            speaker: "Therese Hutchins, Grant Miller",
            variant: "workshop",
          },
          {
            activity: "Interactive sessions 2-6",
            description: "Still to be confirmed",
            speaker: "TBC",
            variant: "workshop",
          },
        ],
        variant: "workshop",
      },
      {
        start: "20:00",
        finish: "21:30",
        duration: "90 mins",
        activity: "IRF Awards Ceremony",
        speaker: "Master of Ceremony",
        location: "Main plenary hall",
        variant: "meeting",
      },
    ],
  },
  {
    title: "Day 4: Thursday 22 April 2027",
    rows: [
      {
        start: "7:00",
        finish: "8:00",
        duration: "60 mins",
        activity: "Breakfast",
        location: "Designated dining area",
        variant: "meal",
      },
      {
        start: "8:30",
        finish: "9:00",
        duration: "30 mins",
        activity: "Overview and arrangements for field trips",
        location: "Main plenary hall",
        variant: "field",
      },
      {
        start: "9:00",
        finish: "9:30",
        duration: "30 mins",
        activity: "Buses in the parking bay for participants",
        location: "Parking lot in front of Convention Centre",
        variant: "field",
      },
      {
        start: "9:30",
        finish: "16:00",
        duration: "All day",
        activity: "Field trips (Iguazu Falls)",
        variant: "field",
      },
      {
        start: "18:30",
        finish: "20:00",
        duration: "90 mins",
        activity: "Auction / Badge swap",
        description: "TBC",
        variant: "meeting",
      },
      {
        start: "20:00",
        finish: "00:00",
        activity: "Cultural Night",
        description: "This is an evening to showcase the local culture.",
        location: "TBC",
        variant: "free",
      },
    ],
  },
  {
    title: "Day 5: Friday 23 April 2027",
    rows: [
      {
        start: "7:00",
        finish: "8:00",
        duration: "60 mins",
        activity: "Breakfast",
        location: "Designated dining area",
        variant: "meal",
      },
      {
        start: "8:00",
        finish: "8:15",
        duration: "15 mins",
        activity: "Update brief for the day by the MC",
        location: "Main plenary hall",
        variant: "registration",
      },
      {
        start: "8:20",
        finish: "9:20",
        duration: "60 mins",
        activity: "IRF Nominee presentations",
        description:
          "Any nominees from the floor are to address IRF members (5 mins max).",
        speaker: "IEC Chair and nominees",
        location: "Main plenary hall",
        variant: "meeting",
      },
      {
        start: "9:25",
        finish: "9:55",
        duration: "30 mins",
        activity: "Plenary 6",
        description: "Surprise",
        speaker: "Surprise",
        location: "Main plenary hall",
        variant: "plenary",
      },
      {
        start: "10:00",
        finish: "10:30",
        duration: "30 mins",
        activity: "Coffee break",
        description: "TBC",
        variant: "meal",
      },
      {
        start: "10:30",
        finish: "11:45",
        duration: "60 mins",
        activity: "IRF Board Elections",
        description: "Voting",
        speaker: "IEC Chair",
        location: "Main plenary hall",
        variant: "meeting",
      },
      {
        start: "12:30",
        finish: "14:00",
        duration: "90 mins",
        activity: "Lunch break",
        location: "Designated dining area",
        variant: "meal",
      },
      {
        start: "14:00",
        finish: "14:30",
        duration: "30 mins",
        activity: "12th WRC Location announcement",
        description:
          "12th WRC Host present a snapshot of the next congress location.",
        speaker: "IRF President and 12th WRC Hosts",
        location: "Main plenary hall",
        variant: "registration",
      },
      {
        start: "14:35",
        finish: "15:05",
        duration: "30 mins",
        activity: "IRF Election announcements",
        description: "IRF Board announcement and official photo.",
        speaker: "IEC Chair",
        location: "Main plenary hall",
        variant: "meeting",
      },
      {
        start: "15:10",
        finish: "16:10",
        duration: "60 mins",
        activity: "Puerto Iguazu Declaration",
        speaker: "Master of Ceremony",
        location: "Main Plenary Hall",
        variant: "registration",
      },
      {
        start: "16:15",
        finish: "16:45",
        duration: "30 mins",
        activity: "Coffee break",
        location: "Main Plenary Hall",
        variant: "meal",
      },
      {
        start: "17:00",
        finish: "17:30",
        duration: "30 mins",
        activity: "Closing ceremony",
        description: "Regroup / WRC Conclusions",
        speaker: "Master of Ceremony",
        location: "Main Plenary Hall",
        variant: "registration",
      },
      {
        activity: "Evening free",
        variant: "free",
      },
    ],
  },
  {
    title: "Day 6: Saturday 24 April 2027",
    rows: [
      {
        start: "7:00",
        finish: "10:00",
        duration: "180 mins",
        activity: "Breakfast",
        location: "Own accommodation venue",
        variant: "meal",
      },
      {
        start: "10:00",
        activity: "Check out for everyone",
        variant: "registration",
      },
    ],
  },
];

const PlannedScheduleTable = () => {
  const thClass =
    "border border-forest-deep/30 bg-forest-mist px-3 py-2 text-left text-xs font-bold text-forest-deep";
  const tdClass = "border border-forest-deep/20 px-3 py-2 align-top text-xs text-forest-deep";
  const variantClasses: Record<ScheduleVariant, string> = {
    registration: "bg-earth-brown/10 font-semibold",
    meal: "bg-gold-warm/35 font-semibold",
    plenary: "bg-forest-mist/70 font-semibold",
    workshop: "bg-rose-100 font-semibold",
    meeting: "bg-purple-100 font-semibold",
    field: "bg-forest-primary/15 font-semibold",
    free: "bg-sky-light/45 font-semibold",
  };

  const ColumnHeader = () => (
    <tr>
      {columns.map((column) => (
        <th key={column} className={thClass}>
          {column}
        </th>
      ))}
    </tr>
  );

  const DayHeader = ({ children }: { children: string }) => (
    <tr>
      <td
        colSpan={7}
        className="border border-forest-deep/30 bg-sky-blue/40 px-3 py-2 text-center text-sm font-bold uppercase text-forest-deep"
      >
        {children}
      </td>
    </tr>
  );

  const cellContent = (value?: string) => (
    <span className="whitespace-pre-line">{value ?? ""}</span>
  );

  const renderRow = (row: ScheduleRow, isChild = false) => (
    <tr key={row.activity}>
      {isChild ? (
        <td colSpan={3} className={`${tdClass} bg-rose-50`} />
      ) : (
        <>
          <td className={tdClass}>{cellContent(row.start)}</td>
          <td className={tdClass}>{cellContent(row.finish)}</td>
          <td className={tdClass}>{cellContent(row.duration)}</td>
        </>
      )}
      <td className={`${tdClass} ${row.variant ? variantClasses[row.variant] : ""} ${isChild ? "pl-6" : ""}`}>
        {cellContent(row.activity)}
      </td>
      <td className={tdClass}>{cellContent(row.description)}</td>
      <td className={tdClass}>{cellContent(row.speaker)}</td>
      <td className={tdClass}>{cellContent(row.location)}</td>
    </tr>
  );

  const mobileDetails = (row: ScheduleChildRow) => (
    <>
      {row.description && <p className="mt-1 whitespace-pre-line">{row.description}</p>}
      {row.speaker && (
        <p className="mt-1"><strong>Speaker / session leader:</strong> {row.speaker}</p>
      )}
      {row.location && (
        <p className="mt-1 whitespace-pre-line"><strong>Location:</strong> {row.location}</p>
      )}
    </>
  );

  return (
    <>
      <div className="space-y-5 text-sm text-forest-deep md:hidden">
        {scheduleDays.map((day) => (
          <section key={day.title}>
            <h3 className="rounded bg-sky-blue/40 px-3 py-2 font-bold">{day.title}</h3>
            <ul className="mt-2 space-y-2">
              {day.rows.map((row, index) => (
                <li key={`${row.activity}-${index}`} className="rounded border border-forest-deep/20 p-3">
                  {row.start && (
                    <p className="mb-1 text-xs tabular-nums">
                      {row.start}{row.finish ? `–${row.finish}` : ""}{row.duration ? ` · ${row.duration}` : ""}
                    </p>
                  )}
                  <h4 className={`rounded px-2 py-1 font-semibold ${row.variant ? variantClasses[row.variant] : ""}`}>
                    {row.activity}
                  </h4>
                  {mobileDetails(row)}
                  {row.children && (
                    <ul className="mt-3 space-y-2 border-l-2 border-rose-200 pl-3">
                      {row.children.map((child) => (
                        <li key={child.activity} className="rounded bg-rose-50 p-2">
                          <h5 className="font-semibold">{child.activity}</h5>
                          {mobileDetails(child)}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <table className="hidden min-w-[1420px] w-full border-collapse bg-card text-left md:table">
        <colgroup>
          <col className="w-[80px]" />
          <col className="w-[80px]" />
          <col className="w-[105px]" />
          <col className="w-[245px]" />
          <col className="w-[560px]" />
          <col className="w-[160px]" />
          <col className="w-[190px]" />
        </colgroup>
        <tbody>
          <tr>
            <td
              rowSpan={2}
              className="border border-forest-deep/30 bg-forest-primary/25 px-3 py-3 text-center text-sm font-bold text-forest-deep"
            >
              19-23 April 2027
            </td>
            <td
              colSpan={6}
              className="border border-forest-deep/30 bg-forest-primary/25 px-3 py-2 text-center text-sm font-bold uppercase text-forest-deep"
            >
              11th IRF World Ranger Congress - Program
            </td>
          </tr>
          <tr>
            <td
              colSpan={6}
              className="border border-forest-deep/30 bg-forest-primary/25 px-3 py-2 text-center text-sm font-semibold text-forest-deep"
            >
              "Recognising Rangers: Advancing the profession to safeguard our future"
            </td>
          </tr>

          {scheduleDays.map((day) => (
            <Fragment key={day.title}>
              <DayHeader>{day.title}</DayHeader>
              <ColumnHeader />
              {day.rows.map((row, index) => (
                <Fragment key={`${row.activity}-${index}`}>
                  {renderRow(row)}
                  {row.children?.map((child) => renderRow(child, true))}
                </Fragment>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default PlannedScheduleTable;
