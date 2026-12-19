
import { Clock, Bookmark, CheckCircle } from "lucide-react";

function ResourceCard({
  resource,
  isSaved,
  isCompleted,
  onSave,
  onComplete,
  showActions = true,
}) {
  return (
    <article className="bg-surface border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow flex flex-col">

      {/* Resource header */}
      <div className="bg-accent/10 h-36 flex items-center justify-center">
        <div className="text-accent text-4xl font-bold">
          {resource.category.charAt(0)}
        </div>
      </div>

      {/* Resource information */}
      <div className="p-5 flex flex-col flex-1">

        <div className="flex justify-between items-center gap-2 mb-3">
          <span className="text-xs font-semibold bg-accent/10 text-accent px-3 py-1 rounded-full">
            {resource.category}
          </span>

          <span className="text-xs text-muted">
            {resource.type}
          </span>
        </div>

        <h3 className="text-lg font-bold text-brand mb-2">
          {resource.title}
        </h3>

        <p className="text-sm text-muted leading-6 mb-4 flex-1">
          {resource.description}
        </p>

        <div className="flex items-center justify-between text-sm text-muted mb-4">
          <span>{resource.level}</span>

          <span className="flex items-center gap-1">
            <Clock size={15} />
            {resource.duration}
          </span>
        </div>

        {/* Start learning */}
        <a
          href={resource.link}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-accent hover:bg-brand text-white text-center font-semibold rounded-lg py-2.5 transition-colors"
        >
          Start Learning
        </a>

        {/* Resource actions */}
        {showActions && (
          <div className="flex gap-2 mt-3">

            {onSave && (
              <button
                type="button"
                onClick={onSave}
                className="flex-1 flex items-center justify-center gap-2 border border-border rounded-lg py-2 text-sm text-body hover:bg-page transition-colors"
              >
                <Bookmark
                  size={16}
                  fill={isSaved ? "currentColor" : "none"}
                />
                {isSaved ? "Saved" : "Save"}
              </button>
            )}

            {onComplete && (
              <button
                type="button"
                onClick={onComplete}
                className="flex-1 flex items-center justify-center gap-2 border border-border rounded-lg py-2 text-sm text-body hover:bg-page transition-colors"
              >
                <CheckCircle
                  size={16}
                  fill={isCompleted ? "currentColor" : "none"}
                />
                {isCompleted ? "Completed" : "Complete"}
              </button>
            )}

          </div>
        )}

      </div>
    </article>
  );
}

export default ResourceCard;
