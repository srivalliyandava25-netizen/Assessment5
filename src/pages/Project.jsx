
function Project() {
  const {
    data: projects,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error occurred while fetching project data.</div>;

  return (
    <div>
      <h1>Projects</h1>
      {Array.isArray(projects) && projects.length > 0 ? (
        <ul>
          {projects.map((project) => (
            
            <li key={project.id}>
              <strong>{project.name}</strong>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No projects available...</p>
      )}
    </div>
  );
}

export default Project;
