import { useEffect } from "react";

import {
  useSearchParams,
  useNavigate
} from "react-router-dom";

function Success() {

  const [searchParams] =
    useSearchParams();

  const navigate = useNavigate();

  useEffect(() => {

    const token =
      searchParams.get("token");

    if (token) {

      localStorage.setItem(
        "token",
        token
      );

      navigate("/");

    }

  }, []);

  return <h2>Login Success...</h2>;
}

export default Success;