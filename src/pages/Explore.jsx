
function Explore() {
  return (
    <div className="min-h-screen bg-page px-6 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Page Heading */}
        <h1 className="text-3xl font-bold text-brand">
          Explore Learning Resources
        </h1>

        <p className="text-muted mt-2">
          Discover resources and develop new skills at your own pace.
        </p>

        {/* Search Bar */}
        <div className="mt-8">
          <input
            type="text"
            placeholder="Search for courses and learning resources..."
            className="w-full border border-border rounded-lg px-4 py-3 bg-surface outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Categories */}
        <h2 className="text-xl font-bold text-brand mt-10 mb-4">
          Explore Categories
        </h2>

        <div className="flex flex-wrap gap-3">
          {["Programming", "Web Development", "Data Analysis", "Design"].map(
            (category) => (
              <button
                key={category}
                className="border border-border bg-surface text-brand px-5 py-2 rounded-lg hover:bg-accent hover:text-white transition"
              >
                {category}
              </button>
            )
          )}
        </div>

        {/* Learning Resources */}
        <h2 className="text-xl font-bold text-brand mt-10 mb-5">
          Popular Learning Resources
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Python Programming",
              description: "Learn Python fundamentals and problem solving.",
              level: "Beginner",
            },
            {
              title: "Web Development",
              description: "Learn HTML, CSS and JavaScript.",
              level: "Beginner",
            },
            {
              title: "Data Analysis",
              description: "Discover how to work with and understand data.",
              level: "Intermediate",
            },
          ].map((course) => (
            <div
              key={course.title}
              className="bg-surface border border-border rounded-xl p-6 shadow-sm"
            >
              <span className="text-accent text-sm font-semibold">
                {course.level}
              </span>

              <h3 className="text-xl font-bold text-brand mt-3">
                {course.title}
              </h3>

              <p className="text-muted mt-2">
                {course.description}
              </p>

              <button className="bg-accent text-white px-5 py-2 rounded-lg mt-5 hover:opacity-90">
                Start Learning
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Explore;
