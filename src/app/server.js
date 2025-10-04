import { app } from "./app.js";
import { config } from "../config/index.js";

app.listen(config.port, () => {
  /* eslint-disable no-console */
  console.log(`Server listening on port ${config.port}`);
});
