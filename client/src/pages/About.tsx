import { useSearchParams } from "react-router";

// /about?message=Hello
const About = () => {

  let [searchParams] = useSearchParams();

  return (
    <>
      <h1>About</h1>
      {searchParams.get("q")}
    </>
  )
}

export default About;