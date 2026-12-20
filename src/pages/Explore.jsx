
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { resources } from "../data/resources";
import ResourceCard from "../components/ResourceCard";

import {
  getSavedResources,
  saveResource,
  removeSavedResource,
  getCompletedResources,
  completeResource,
  uncompleteResource,
} from "../utils/storage";

function Explore() {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );

  const [level, setLevel] = useState("All");
  const [sort, setSort] = useState("default");

  const [saved, setSaved] = useState(getSavedResources);
  const [completed, setCompleted] = useState(getCompletedResources);

  const filteredResources = useMemo(function () {
    let result = resources.filter(function (resource) {
      const matchesSearch =
        resource.title.toLowerCase().includes(search.toLowerCase()) ||
        resource.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || resource.category === category;

      const matchesLevel =
        level === "All" || resource.level === level;

      return matchesSearch && matchesCategory && matchesLevel;
    });

    if (sort === "title") {
      result = [...result].sort(function (a, b) {
        return a.title.localeCompare(b.title);
      });
    }

    if (sort === "duration") {
      result = [...result].sort(function (a, b) {
        return parseInt(a.duration) - parseInt(b.duration);
      });
    }

    return result;
  }, [search, category, level, sort]);

  function handleSave(id) {
    if (saved.includes(id)) {
      setSaved(removeSavedResource(id));
    } else {
      setSaved(saveResource(id));
    }
  }

  function handleComplete(id) {
    if (completed.includes(id)) {
      setCompleted(uncompleteResource(id));
    } else {
      setCompleted(completeResource(id));
    }
  }

  function clearFilters() {
    setSearch("");
    setCategory("All");
    setLevel("All");
    setSort("default");
  }

  const filterClass =
    "w-full border border-border bg-surface text-body rounded-lg px-4 py-3 outline-none focus:border-accent";

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      {/* Page heading */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-brand mb-3">
          Explore Learning Resources
        </h1>

        <p className="text-muted leading-6">
          Discover learning materials and find the skills you want to develop.
        </p>
      </div>

      {/* Search and filters */}
      <div className="bg-surface border border-border rounded-xl p-5 mb-9">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

          <input
            type="text"
            value={search}
            onChange={function (event) {
              setSearch(event.target.value);
            }}
            placeholder="Search resources..."
            className={filterClass}
          />

          <select
            value={category}
            onChange={function (event) {
              setCategory(event.target.value);
            }}
            className={filterClass}
          >
            <option value="All">All Categories</option>

            {Array.from(new Set(resources.map(function (item) {
              return item.category;
            }))).map(function (name) {
              return (
                <option key={name} value={name}>
                  {name}
                </option>
              );
            })}
          </select>

          <select
            value={level}
            onChange={function (event) {
              setLevel(event.target.value);
            }}
            className={filterClass}
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <select
            value={sort}
            onChange={function (event) {
              setSort(event.target.value);
            }}
            className={filterClass}
          >
            <option value="default">Default Sorting</option>
            <option value="title">Sort by Title</option>
            <option value="duration">Sort by Duration</option>
          </select>

        </div>
      </div>

      {/* Resource heading */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-6">
        <h2 className="text-xl font-bold text-brand">
          Available Resources
        </h2>

        <p className="text-sm text-muted">
          {filteredResources.length} results found
        </p>
      </div>

      {/* Resource list */}
      {filteredResources.length > 0 ? (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredResources.map(function (resource) {
            return (
              <ResourceCard
                key={resource.id}
                resource={resource}
                isSaved={saved.includes(resource.id)}
                isCompleted={completed.includes(resource.id)}
                onSave={function () {
                  handleSave(resource.id);
                }}
                onComplete={function () {
                  handleComplete(resource.id);
                }}
              />
            );
          })}

        </div>

      ) : (

        /* Empty state */
        <div className="bg-surface border border-border rounded-xl p-12 text-center">

          <h3 className="text-xl font-bold text-brand mb-2">
            No resources found
          </h3>

          <p className="text-muted mb-5">
            Try another search term or change your filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="bg-accent hover:bg-brand text-white font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            Clear Filters
          </button>

        </div>

      )}

    </section>
  );
}

export default Explore;
