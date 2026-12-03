import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Breadcrumbs, Button, Typography } from "@mui/material";

import projectAPI from "../../api/projectAPI";

const linkStyle = {
  minWidth: 0,
  p: 0,
  color: "text.secondary",
  fontWeight: 500,
  "&:hover": {
    backgroundColor: "transparent",
    color: "primary.main",
  },
};

function ProjectBreadcrumbs({ current }) {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);

  useEffect(() => {
    let ignore = false;

    const loadProject = async () => {
      try {
        const data = await projectAPI.getProject(Number(projectId));
        if (!ignore) setProject(data);
      } catch (error) {
        console.error("Failed to load project:", error);
      }
    };

    loadProject();

    return () => {
      ignore = true;
    };
  }, [projectId]);

  return (
    <Breadcrumbs sx={{ mb: { xs: 2.5, md: 3 } }}>
      <Button onClick={() => navigate("/dashboard")} sx={linkStyle}>
        Dashboard
      </Button>

      <Button onClick={() => navigate("/projects")} sx={linkStyle}>
        Projects
      </Button>

      <Button
        onClick={() => navigate(`/projects/${projectId}`)}
        sx={{
          ...linkStyle,
          display: "block",
          maxWidth: { xs: 150, sm: 300 },
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {project?.name || "Project"}
      </Button>

      <Typography color="text.primary" fontWeight={600}>
        {current}
      </Typography>
    </Breadcrumbs>
  );
}

export default ProjectBreadcrumbs;