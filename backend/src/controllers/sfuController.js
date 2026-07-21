const DAY_MAP = { Mo: "Mon", Tu: "Tue", We: "Wed", Th: "Thu", Fr: "Fri" };

function padTime(time) {
  const [h, m] = time.split(":");
  return `${h.padStart(2, "0")}:${m}`;
}

export async function getSfuSections(req, res) {
  try {
    const { term, dept, number } = req.query;

    if (!term) {
      return res.status(400).json({ message: "Please provide a term (e.g. 2025-fall)" });
    }

    const params = new URLSearchParams({ term });
    if (dept) params.set("dept", dept);
    if (number) params.set("number", number);

    const sfuRes = await fetch(`https://api.sfucourses.com/v1/rest/sections?${params.toString()}`);

    if (!sfuRes.ok) {
      if (sfuRes.status === 404) {
        return res.status(404).json({ message: "No sections found for the specified criteria" });
      }
      return res.status(502).json({ message: "Failed to fetch data from SFU course API" });
    }

    const courses = await sfuRes.json();

    const normalized = courses.map((course) => {
      const sections = course.sections.map((section) => {
        const instructorNames = (section.instructors || []).map((i) => i.name).join(", ");
        const blocks = [];

        for (const meeting of section.schedules || []) {
          const days = (meeting.days || "").split(",").map((d) => d.trim());
          for (const dayCode of days) {
            const day = DAY_MAP[dayCode];
            if (!day) continue; // skip Sat/Sun/unrecognized codes
            blocks.push({
              day,
              course: `${course.dept}${course.number} ${section.section} (${meeting.sectionCode})`,
              professor: instructorNames,
              room: meeting.campus,
              startTime: padTime(meeting.startTime),
              endTime: padTime(meeting.endTime),
            });
          }
        }

        // online/async sections (OLC, IND, ...) have no days/times — keep them addable as one untimed block
        if (blocks.length === 0) {
          const meeting = section.schedules?.[0];
          blocks.push({
            course: `${course.dept}${course.number} ${section.section} (${meeting?.sectionCode || "OLC"})`,
            professor: instructorNames,
            room: meeting?.campus || "",
          });
        }

        return {
          section: section.section,
          sectionCode: section.schedules?.[0]?.sectionCode,
          classNumber: section.classNumber,
          instructors: instructorNames,
          blocks,
        };
      });

      return {
        dept: course.dept,
        number: course.number,
        title: course.title,
        term: course.term,
        sections,
      };
    });

    res.status(200).json(normalized);
  } catch (error) {
    console.error("Error in getSfuSections controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
