import Axios from 'axios';

const http = Axios.create({
  // baseURL: `https://qvcj88oc8b.execute-api.ca-central-1.amazonaws.com/staging/v2/claclaws`,
  baseURL: `http://localhost:8080/v2/claclaws`,
});

export default http;