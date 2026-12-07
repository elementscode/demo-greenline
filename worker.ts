/**
 * Brings up the services jobs and tests need, so `db.query`, `db.tx()` and `email()`
 * work there the same way they do in an `@rpc` handler.
 */
import { Services, db } from "@elements/app";
import config from "#config";

Services.start(config);
