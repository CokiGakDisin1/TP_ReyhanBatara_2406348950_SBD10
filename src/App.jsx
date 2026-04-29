import { useState, useEffect } from 'react'

const response = {
  page: 1,
  results: [
    {
      userId: 1,
      id: 1,
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
      image: "https://picsum.photos/seed/1/500/300",
    },
    {
      userId: 1,
      id: 2,
      title: "qui est esse",
      body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
      image: "https://picsum.photos/seed/2/500/300",
    },
    {
      userId: 1,
      id: 3,
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
      image: "https://picsum.photos/seed/3/500/300",
    },
    {
      userId: 1,
      id: 4,
      title: "eum et est occaecati",
      body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
      image: "https://picsum.photos/seed/4/500/300",
    },
    {
      userId: 1,
      id: 5,
      title: "nesciunt quas odio",
      body: "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
      image: "https://picsum.photos/seed/5/500/300",
    },
  ],
}

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-gradient-to-r from-violet-700 to-indigo-600 shadow-lg sticky top-0 z-50">
      <span className="text-white text-xl font-bold tracking-wide">
        Reyhan Batara
      </span>
      <ul className="flex gap-8 list-none m-0 p-0">
        {["Home", "Profile", "Contact"].map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="text-violet-100 hover:text-white font-medium transition-colors duration-200 text-sm uppercase tracking-widest"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Card({ title, body, image, id }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100">
      <img
        src={image}
        alt={`Post ${id}`}
        className="w-full h-48 object-cover"
      />
      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-600 mb-2">
          Post #{id}
        </span>
        <h2 className="text-gray-800 font-bold text-base leading-snug mb-3 line-clamp-2 capitalize">
          {title}
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed flex-1 line-clamp-4 whitespace-pre-line">
          {body}
        </p>
        <button className="mt-4 text-sm font-semibold text-violet-600 hover:text-violet-800 self-start transition-colors duration-200">
          Read more →
        </button>
      </div>
    </div>
  )
}

function CounterDemo() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`${count} is divisible by 10!`)
    }
  }, [count])

  return (
    <section id="counter" className="py-16 px-6 bg-gradient-to-br from-violet-50 to-indigo-50">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
        Counter Demo
      </h2>
      <p className="text-center text-gray-500 mb-10 text-sm">
        Uses <code className="bg-violet-100 text-violet-700 px-1 rounded">useState</code> &{" "}
        <code className="bg-indigo-100 text-indigo-700 px-1 rounded">useEffect</code> — alerts when value is divisible by 10
      </p>

      <div className="flex flex-col items-center gap-6">
        <div className="w-36 h-36 rounded-full bg-white shadow-lg border-4 border-violet-300 flex items-center justify-center">
          <span className="text-5xl font-extrabold text-violet-700">{count}</span>
        </div>

        <div className="flex gap-4">
          <button
            id="btn-decrement"
            onClick={() => setCount((c) => c - 1)}
            className="w-14 h-14 rounded-xl bg-white border-2 border-gray-200 text-2xl font-bold text-gray-600 hover:bg-red-50 hover:border-red-300 hover:text-red-600 shadow-sm transition-all duration-200"
          >
            −
          </button>

          <button
            id="btn-reset"
            onClick={() => setCount(0)}
            className="px-6 h-14 rounded-xl bg-white border-2 border-gray-200 text-sm font-bold text-gray-500 hover:bg-gray-100 shadow-sm transition-all duration-200 uppercase tracking-widest"
          >
            Reset
          </button>

          <button
            id="btn-increment"
            onClick={() => setCount((c) => c + 1)}
            className="w-14 h-14 rounded-xl bg-violet-600 border-2 border-violet-600 text-2xl font-bold text-white hover:bg-violet-700 shadow-md transition-all duration-200"
          >
            +
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-2">
          Next alert at:{" "}
          <span className="font-semibold text-violet-500">
            {count >= 0
              ? count + (10 - (count % 10 === 0 && count !== 0 ? 10 : count % 10))
              : count - (count % 10 === 0 ? 10 : count % 10)}
          </span>
        </p>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <header id="home" className="py-16 text-center bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">
          Modul 10 — React Fundamentals
        </h1>
        <p className="text-violet-200 text-lg max-w-xl mx-auto">
          Navbar · Card Grid · useState & useEffect
        </p>
      </header>

      <section id="profile" className="py-14 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          Latest Posts
        </h2>
        <p className="text-center text-gray-400 text-sm mb-10">
          Rendered with <code className="bg-gray-100 px-1 rounded text-violet-600">.map()</code> on a responsive Tailwind grid
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {response.results.map((post) => (
            <Card
              key={post.id}
              id={post.id}
              title={post.title}
              body={post.body}
              image={post.image}
            />
          ))}
        </div>
      </section>

      <CounterDemo />

      <footer id="contact" className="py-8 text-center text-gray-400 text-sm bg-white border-t border-gray-100">
        © 2025 Reyhan Batara — Teknik Komputer
      </footer>
    </div>
  )
}

export default App
