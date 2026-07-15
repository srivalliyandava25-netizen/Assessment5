import { useActionData } from 'react-router-dom'

function ProjectAction() {
  const actionData = useActionData();

  return (
    <div>ProjectAction</div>
  )
}

export default ProjectAction