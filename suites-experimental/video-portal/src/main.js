import "./polymer.js";
import "./elements/shared/primitives.js";
import "./elements/shared/lockup-parts.js";
import "./elements/search/search-items.js";
import "./elements/search/search-page.js";
import "./elements/watch/watch-parts.js";
import "./elements/watch/comments.js";
import "./elements/watch/watch-page.js";
import "./elements/channel/channel.js";
import "./elements/app/masthead.js";
import "./elements/app/shell.js";
import { logger } from "./core/logging.js";
import { pageNavigator } from "./core/navigation.js";
import { fetchJson } from "./core/network.js";
import { setSearchHistory } from "./core/search-history.js";
import { Topics, pubsub } from "./core/pubsub.js";
import { warmServer } from "./server/server.js";

async function start() {
    warmServer();
    logger.setSender((body) => fetchJson("log", body));
    const app = document.getElementById("app");
    const guide = await fetchJson("guide");
    app.guideSections = guide.sections;
    setSearchHistory(guide.searchHistory);
    pubsub.subscribeOnce(Topics.NAVIGATE_FINISH, () => {
        app.loaded = true;
    });
    await pageNavigator.navigate("home", {}, { replace: true });
}

start();
