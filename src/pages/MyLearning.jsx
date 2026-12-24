import { useState } from "react";
import { BookOpen, Bookmark, CheckCircle, Trash2 } from "lucide-react";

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

function MyLearning() {
  const [saved, setSaved] = useState(getSavedResources);
  const [completed, setCompleted] = useState(getCompletedResources);

  const savedResources = resources.filter(function (resource) {
    return saved.includes(resource.id);
  });

  const completedResources = resources.filter(function (resource) {
    return completed.includes(resource.id);
  });

  const progress =
    saved.length === 0
      ? 0
      : Math.round((completed.length / saved.length) * 100);

  function handleRemove(id) {
    setSaved(removeSavedResource(id));
  }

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

  const statCardClass =
    "bg-surface border border-border rounded-xl p-6";

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      {/* Page heading */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-brand mb-3">
          My Learning
        </h1>

        <p className="text-muted leading-6">
          Manage your saved resources and track your learning progress.
        </p>
      </div>

      {/* Learning statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

        <div className={statCardClass}>
          <Bookmark className="text-accent mb-4" size={27} />

          <p className="text-3xl font-bold text-brand">
            {saved.length}
          </p>

          <p className="text-muted mt-1">
            Saved Resources
          </p>
        </div>

        <div className={statCardClass}>
          <CheckCircle className="text-accent mb-4" size={27} />

          <p className="text-3xl font-bold text-brand">
            {completed.length}
          </p>

          <p className="text-muted mt-1">
            Completed Resources
          </p>
        </div>

        <div className={statCardClass}>
          <BookOpen className="text-accent mb-4" size={27} />

          <p className="text-3xl font-bold text-brand">
            {progress}%
          </p>

          <p className="text-muted mt-1">
            Learning Progress
          </p>

          <div className="bg-page rounded-full h-2 mt-4 overflow-hidden">
            <div
              className="bg-accent h-full rounded-full transition-all"
              style={{ width: progress + "%" }}
            />
          </div>
        </div>

      </div>

      {/* Saved resources */}
      <div className="mb-12">

        <h2 className="text-xl font-bold text-brand mb-6">
          Saved Resources
        </h2>

        {savedResources.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {savedResources.map(function (resource) {
              return (
                <div key={resource.id} className="relative">

                  <ResourceCard
                    resource={resource}
                    isSaved={true}
                    isCompleted={completed.includes(resource.id)}
                    onComplete={function () {
                      handleComplete(resource.id);
                    }}
                    showActions={true}
                  />

                  <button
                    type="button"
                    onClick={function () {
                      handleRemove(resource.id);
                    }}
                    className="absolute top-3 right-3 bg-surface border border-border rounded-full p-2 shadow-sm text-red-600 hover:bg-red-50 transition-colors"
                    aria-label="Remove saved resource"
                    title="Remove saved resource"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>
              );
            })}

          </div>
        ) : (
          <div className="bg-surface border border-border rounded-xl p-10 text-center">

            <Bookmark className="mx-auto text-muted mb-4" size={35} />

            <h3 className="font-bold text-lg text-brand">
              No saved resources yet
            </h3>

            <p className="text-muted mt-2">
              Visit Explore and save resources you want to learn.
            </p>

          </div>
        )}

      </div>

      {/* Completed resources */}
      <div>

        <h2 className="text-xl font-bold text-brand mb-6">
          Completed Learning
        </h2>

        {completedResources.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {completedResources.map(function (resource) {
              return (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  isSaved={saved.includes(resource.id)}
                  isCompleted={true}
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
          <div className="bg-surface border border-border rounded-xl p-8 text-center">
            <p className="text-muted">
              Your completed resources will appear here.
            </p>
          </div>
        )}

      </div>

    </section>
  );
}

export default MyLearning;