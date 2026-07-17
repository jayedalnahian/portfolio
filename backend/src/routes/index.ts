import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import heroRoutes from "../modules/hero/router";
import aboutRoutes from "../modules/about/router";
import skillsRoutes from "../modules/skills/router";
import techArsenalRoutes from "../modules/tech-arsenal/router";
import educationRoutes from "../modules/education/router";
import experienceRoutes from "../modules/experience/router";
import projectsRoutes from "../modules/projects/router";
import servicesRoutes from "../modules/services/router";
import testimonialsRoutes from "../modules/testimonials/router";
import blogRoutes from "../modules/blog/router";
import contactRoutes from "../modules/contact/router";
import footerRoutes from "../modules/footer/router";
import socialLinksRoutes from "../modules/social-links/router";
import sectionConfigRoutes from "../modules/section-config/router";

const router = Router();

router.use("/auth", authRoutes);
router.use("/hero", heroRoutes);
router.use("/about", aboutRoutes);
router.use("/skills", skillsRoutes);
router.use("/tech-arsenal", techArsenalRoutes);
router.use("/education", educationRoutes);
router.use("/experience", experienceRoutes);
router.use("/projects", projectsRoutes);
router.use("/services", servicesRoutes);
router.use("/testimonials", testimonialsRoutes);
router.use("/blog", blogRoutes);
router.use("/contact", contactRoutes);
router.use("/footer", footerRoutes);
router.use("/social-links", socialLinksRoutes);
router.use("/section-config", sectionConfigRoutes);

export { router as IndexRouter };
