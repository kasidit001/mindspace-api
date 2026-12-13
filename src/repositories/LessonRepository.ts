import { Op } from "sequelize";
import { Course, Lesson } from "../models";
import { accessLiteral, type Viewer } from "../utils/courseAccess";

// `where: { published: true }` on the include makes it an INNER JOIN (Sequelize's
// default when an include has a where clause) — a lesson whose course is an
// unpublished draft comes back as not-found here, same as a lesson that doesn't
// exist at all, rather than leaking that a draft course exists. `includeUnpublished`
// lifts that for a SYSTEM_ADMIN browsing their own drafts.
export function findByIdWithCourse(id: string, viewer: Viewer, includeUnpublished = viewer.isAdmin) {
  return Lesson.findByPk(id, {
    include: [
      {
        model: Course,
        as: "course",
        attributes: ["id", "title", "slug"],
        // Always an INNER JOIN: the access condition applies to everyone, drafts only to non-admins.
        where: {
          [Op.and]: [includeUnpublished ? {} : { published: true }, accessLiteral('"course"."id"', viewer)],
        },
      },
    ],
  });
}

// Every lab of every lesson in a published course, for the practice queue. Only the columns
// the queue needs are read; drafts are excluded by the same inner join as above.
export function findAllWithLabs(viewer: Viewer) {
  return Lesson.findAll({
    attributes: ["id", "titleEn", "titleTh", "slug", "order", "sectionEn", "labs"],
    include: [{ model: Course, as: "course", attributes: ["id", "title", "slug"], where: { [Op.and]: [{ published: true }, accessLiteral('"course"."id"', viewer)] } }],
    order: [["order", "ASC"]],
  });
}
