const repositoryList = document.querySelector("#repository-list");
const status = document.querySelector("#status");

async function loadRepositories() {
  try {
    const response = await fetch("events.json");

    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status})`);
    }

    const repositories = await response.json();

    repositoryList.replaceChildren(...repositories.map(createRepositoryCard));
    status.hidden = true;
  } catch (error) {
    status.textContent = "Unable to load the repository log.";
    status.classList.add("error");
    console.error(error);
  }
}

function createRepositoryCard(repository) {
  const item = document.createElement("li");
  item.className = "repository-card";

  const name = document.createElement("a");
  name.className = "repository-name";
  name.href = repository.url;
  name.target = "_blank";
  name.rel = "noopener noreferrer";
  name.textContent = repository.name;

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = repository.description;

  const meta = document.createElement("div");
  meta.className = "repository-meta";

  const language = document.createElement("span");
  language.textContent = repository.language;

  const starredAt = document.createElement("time");
  starredAt.dateTime = repository.starred_at;
  starredAt.textContent = `Starred ${formatDate(repository.starred_at)}`;

  meta.append(language, starredAt);
  item.append(name, description, meta);

  return item;
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${dateString}T00:00:00Z`));
}

loadRepositories();
