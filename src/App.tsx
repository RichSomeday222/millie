import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  ShoppingBag,
  Plus,
  Minus,
  X,
  Leaf,
  Sparkles,
  Check,
  BookOpen,
  RotateCcw,
  Menu,
  Instagram,
  Heart,
} from "lucide-react";
import { bugs, art, price, type Bug, type Category } from "./data";
import { Botanical, Package, Logo } from "./components/Artwork";
import Modal from "./components/Modal";
type Bag = Record<Category, number>;
function readStorage<T>(
  key: string,
  fallback: T,
  valid: (v: unknown) => boolean,
): T {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "null");
    return valid(v) ? v : fallback;
  } catch {
    return fallback;
  }
}
const validBag = (v: unknown) =>
  !!v &&
  typeof v === "object" &&
  ["Moth", "Beetle"].every(
    (k) =>
      Number.isInteger((v as Bag)[k as Category]) &&
      (v as Bag)[k as Category] >= 0 &&
      (v as Bag)[k as Category] <= 99,
  );
export default function App() {
  const [bag, setBag] = useState<Bag>(() =>
    readStorage("millie.bag.v1", { Moth: 0, Beetle: 0 }, validBag),
  );
  const [collected, setCollected] = useState<string[]>(() =>
    readStorage(
      "millie.journal.v1",
      [],
      (v) =>
        Array.isArray(v) &&
        v.length <= bugs.length &&
        new Set(v).size === v.length &&
        v.every((x) => typeof x === "string" && bugs.some((b) => b.id === x)),
    ),
  );
  const [bagOpen, setBagOpen] = useState(false),
    [detail, setDetail] = useState<Bug | null>(null),
    [shop, setShop] = useState<Category | null>(null),
    [menu, setMenu] = useState(false),
    [toast, setToast] = useState("");
  const [filter, setFilter] = useState("All"),
    [habitat, setHabitat] = useState("All habitats"),
    [journal, setJournal] = useState<Category>("Moth"),
    [mystery, setMystery] = useState<Category>("Moth"),
    [phase, setPhase] = useState<"closed" | "opening" | "revealed">("closed"),
    [revealed, setRevealed] = useState<Bug | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem("millie.bag.v1", JSON.stringify(bag));
      localStorage.setItem("millie.journal.v1", JSON.stringify(collected));
    } catch {
      setStorageError(true);
    }
  }, [bag, collected]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const add = (c: Category) => {
    setBag((b) => ({ ...b, [c]: Math.min(99, b[c] + 1) }));
    setToast(`${c} blind box added to your bag`);
  };
  const update = (c: Category, d: number) =>
    setBag((b) => ({ ...b, [c]: Math.max(0, Math.min(99, b[c] + d)) }));
  const openBox = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    timer.current = setTimeout(() => {
      const pool = bugs.filter((b) => b.category === mystery);
      const n = new Uint32Array(1);
      crypto.getRandomValues(n);
      setRevealed(pool[n[0] % pool.length]);
      setPhase("revealed");
    }, 1400);
  };
  const save = () => {
    if (!revealed) return;
    setCollected((v) => (v.includes(revealed.id) ? v : [...v, revealed.id]));
    setToast(`${revealed.name} saved to your journal`);
  };
  const reset = (c?: Category) => {
    if (timer.current) clearTimeout(timer.current);
    if (c) setMystery(c);
    setPhase("closed");
    setRevealed(null);
  };
  const count = bag.Moth + bag.Beetle;
  const filtered = bugs.filter(
    (b) =>
      (filter === "All" || b.category === filter) &&
      (habitat === "All habitats" || b.habitat === habitat),
  );
  const collectionBugs = bugs.filter((b) => b.category === journal);
  return (
    <>
      <div className="announcement">
        A little art. A little nature. A little surprise.{" "}
        <a href="#mystery">
          Meet your next tiny treasure <ArrowUpRight size={12} />
        </a>
      </div>
      <header>
        <a href="#home" aria-label="Millie home">
          <Logo />
        </a>
        <nav aria-label="Main navigation" className={menu ? "nav open" : "nav"}>
          {[
            ["Home", "home"],
            ["Collections", "collections"],
            ["Discover", "discover"],
            ["My Collection", "journal"],
          ].map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
              {label}
              {id === "journal" && collected.length > 0 && (
                <small>{collected.length}</small>
              )}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="bag-button"
            onClick={() => setBagOpen(true)}
            aria-label={`Open shopping bag, ${count} items`}
          >
            <ShoppingBag size={20} strokeWidth={1.3} />
            <span>Bag ({count})</span>
          </button>
          <button
            className="icon-button mobile-menu"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle navigation"
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="little-star">✳</span> SMALL CREATURES.
              EXTRAORDINARY STORIES.
            </div>
            <h1>
              Little wonders.
              <br />
              Big <em>discoveries.</em>
            </h1>
            <p>
              For the curious at heart.
              <br />
              Meet collectible ceramic creatures inspired by the extraordinary
              little world around us.
            </p>
            <div className="hero-buttons">
              <a className="button primary" href="#collections">
                Explore the collections <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#mystery">
                Discover your bug <ArrowRight size={16} />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="small-line" /> INSPIRED BY NATURE. MADE TO BE
              TREASURED.
            </div>
          </div>
          <div className="hero-art">
            <div className="art-orbit" />
            <Botanical className="hero-botanical" />
            <span className="hero-annotation annotation-one">
              a tiny world,
              <br />
              <i>waiting to be found.</i>
              <svg viewBox="0 0 90 45" aria-hidden="true">
                <path
                  d="M5 4 Q25 42 80 27 M73 20 L82 27 L72 33"
                  fill="none"
                  stroke="currentColor"
                />
              </svg>
            </span>
            <img
              className="hero-moth drifting"
              src={art("comet")}
              alt="Illustrative comet moth with long, delicate tails"
            />
            <Package category="Beetle" className="hero-box-back" />
            <Package className="hero-box-front" />
            <img
              className="hero-beetle drifting"
              src={art("pink")}
              alt="Pink ceramic-inspired beetle illustration"
            />
            <span className="tiny-spark spark-one">✧</span>
            <span className="tiny-spark spark-two">✳</span>
            <div className="round-stamp">
              A LITTLE
              <br />
              <span>WONDER</span>
              <br />
              IN EVERY BOX
            </div>
            <span className="hero-annotation annotation-two">
              01 / the beginning of a collection
            </span>
          </div>
          <a href="#collections" className="scroll-note">
            <ArrowDown size={14} /> A world of little wonders awaits
          </a>
        </section>
        <div className="brand-strip">
          <span>
            <Leaf size={17} /> Inspired by real species
          </span>
          <span>✳</span>
          <span>
            <Heart size={16} /> Little ceramic companions
          </span>
          <span>✳</span>
          <span>
            <BookOpen size={16} /> A story in every box
          </span>
          <span>✳</span>
          <span>
            <Sparkles size={16} /> Made for the curious
          </span>
        </div>
        <section id="collections" className="collections section-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / THE COLLECTIONS</p>
              <h2>
                Find your kind of <em>wonder.</em>
              </h2>
            </div>
            <p>
              Two tiny worlds. Endless fascination.
              <br />
              Which one will you wander into?
            </p>
          </div>
          <div className="collection-layout">
            {(["Moth", "Beetle"] as Category[]).map((c, i) => (
              <article
                key={c}
                className={`collection-feature ${c.toLowerCase()}-feature`}
              >
                <button
                  className="collection-visual"
                  onClick={() => setShop(c)}
                  aria-label={`View ${c} Collection`}
                >
                  <span className="visual-label">
                    SERIES {i ? "02" : "01"} /{" "}
                    {i ? "THE LITTLE JEWELS" : "THE NIGHT WANDERERS"}
                  </span>
                  <div className="collection-circle" />
                  <Botanical />
                  <Package category={c} />
                  <img
                    className="collection-fly"
                    src={art(i ? "tansy" : "rosy")}
                    alt={`${i ? "Tansy beetle" : "Rosy maple moth"} illustration`}
                  />
                  <span className="visual-count">
                    {i ? "5" : "6"} little wonders to discover{" "}
                    <ArrowUpRight size={17} />
                  </span>
                </button>
                <div className="collection-info">
                  <div>
                    <p className="eyebrow">
                      CERAMIC BLIND BOX · SERIES {i ? "02" : "01"}
                    </p>
                    <h3>The {c.toLowerCase()} collection</h3>
                  </div>
                  <span className="price">
                    ${price}
                    <small> / box</small>
                  </span>
                </div>
                <p className="collection-description">
                  {i
                    ? "Jewel-like shells. Unexpected colors. Tiny treasures inspired by nature’s most extraordinary beetles."
                    : "Dreamy colors. Delicate wings. Meet the extraordinary moths that make the night a little more magical."}
                </p>
                <div
                  className="collection-miniatures"
                  aria-label={`Preview ${c} species`}
                >
                  {bugs
                    .filter((b) => b.category === c)
                    .map((b) => (
                      <button
                        key={b.id}
                        onClick={() => setDetail(b)}
                        aria-label={`Meet ${b.name}`}
                      >
                        <img src={art(b.id)} alt={b.name} />
                      </button>
                    ))}
                </div>
                <div className="collection-actions">
                  <button className="text-link" onClick={() => setShop(c)}>
                    View collection <ArrowUpRight size={16} />
                  </button>
                  <button className="button outline" onClick={() => add(c)}>
                    Add to bag <Plus size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="collection-caption">
            A ceramic collectible + a species story card + the joy of a little
            surprise.
          </p>
        </section>
        <section id="mystery" className="mystery">
          <div className="mystery-inner">
            <div className="mystery-copy">
              <p className="eyebrow">02 / A MOMENT OF DISCOVERY</p>
              <h2>
                Meet your
                <br />
                <em>mystery bug.</em>
              </h2>
              <p>
                A little anticipation. A flutter of possibility.
                <br />
                Your next tiny companion is waiting inside.
              </p>
              <div
                className="segmented dark"
                aria-label="Choose a blind box collection"
              >
                {(["Moth", "Beetle"] as Category[]).map((c) => (
                  <button
                    key={c}
                    className={mystery === c ? "active" : ""}
                    aria-pressed={mystery === c}
                    onClick={() => reset(c)}
                  >
                    {c} collection
                  </button>
                ))}
              </div>
              <ol className="mystery-steps">
                <li>
                  <span>01</span> Pick your collection
                </li>
                <li>
                  <span>02</span> Open a little wonder
                </li>
                <li>
                  <span>03</span> Make it part of your story
                </li>
              </ol>
              <span className="prototype-note">
                A free virtual unboxing. Curiosity encouraged.
              </span>
            </div>
            <div className={`unboxing-stage ${phase}`} aria-live="polite">
              <div className="stage-ring" />
              <span className="stage-star one">✧</span>
              <span className="stage-star two">✧</span>
              {phase !== "revealed" ? (
                <>
                  <div className="mystery-silhouette">
                    <img
                      src={art(mystery === "Moth" ? "luna" : "hercules")}
                      alt="Mystery insect silhouette"
                    />
                    <span>?</span>
                  </div>
                  <button
                    className="open-box"
                    onClick={openBox}
                    disabled={phase === "opening"}
                    aria-label={`Open a ${mystery} mystery blind box`}
                  >
                    <Package category={mystery} />
                  </button>
                  <button
                    className="button lime"
                    onClick={openBox}
                    disabled={phase === "opening"}
                  >
                    {phase === "opening"
                      ? "A little wonder is waking…"
                      : "Open your blind box"}{" "}
                    <Sparkles size={17} />
                  </button>
                  <span className="stage-hint">
                    {phase === "opening"
                      ? "What could it be?"
                      : "Click the box. Let wonder find you."}
                  </span>
                </>
              ) : (
                revealed && (
                  <div className="reveal-card">
                    <span className="eyebrow">HELLO, LITTLE WONDER</span>
                    <img
                      className="revealed-bug"
                      src={art(revealed.id)}
                      alt={revealed.name}
                    />
                    <span className="reveal-category">
                      {revealed.category} collection · {revealed.habitat}
                    </span>
                    <h3>{revealed.name}</h3>
                    <p>{revealed.fact}</p>
                    <div className="reveal-actions">
                      <button
                        className="button lime"
                        onClick={save}
                        disabled={collected.includes(revealed.id)}
                      >
                        {collected.includes(revealed.id) ? (
                          <>
                            <Check size={16} /> Saved to your journal
                          </>
                        ) : (
                          <>
                            Add to my collection <Plus size={16} />
                          </>
                        )}
                      </button>
                      <button
                        className="light-link"
                        onClick={() => setDetail(revealed)}
                      >
                        View species card <ArrowUpRight size={14} />
                      </button>
                      <button className="light-link" onClick={() => reset()}>
                        <RotateCcw size={14} /> Discover another
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </section>
        <section id="discover" className="discover section-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / THE FIELD GUIDE</p>
              <h2>
                A tiny world.
                <br />
                An extraordinary <em>one.</em>
              </h2>
            </div>
            <p>
              Every little creature has a story.
              <br />
              Take a closer look at the lives behind the collectibles.
            </p>
          </div>
          <div className="filter-bar">
            <div className="segmented" aria-label="Filter by collection">
              {["All", "Moth", "Beetle"].map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={filter === c ? "active" : ""}
                  aria-pressed={filter === c}
                >
                  {c === "All" ? "All little wonders" : `${c}s`}
                </button>
              ))}
            </div>
            <label className="habitat-filter">
              <Leaf size={15} />
              <span className="sr-only">Filter by habitat</span>
              <select
                value={habitat}
                onChange={(e) => setHabitat(e.target.value)}
              >
                {[
                  "All habitats",
                  "Forest",
                  "Woodland",
                  "Wetland",
                  "To be confirmed",
                ].map((h) => (
                  <option key={h}>{h}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="species-grid">
            {filtered.map((b) => (
              <button
                className="specimen"
                key={b.id}
                onClick={() => setDetail(b)}
              >
                <div className={`specimen-art ${b.category.toLowerCase()}`}>
                  <span className="specimen-number">
                    NO. {String(bugs.indexOf(b) + 1).padStart(2, "0")}
                  </span>
                  {collected.includes(b.id) && (
                    <span className="collected-mark" aria-label="Collected">
                      <Check size={14} />
                    </span>
                  )}
                  <img src={art(b.id)} alt={`${b.name} illustration`} />
                  <span className="specimen-plus">
                    <Plus size={18} />
                  </span>
                </div>
                <span className="specimen-category">
                  {b.category.toUpperCase()} COLLECTION /{" "}
                  {b.habitat.toUpperCase()}
                </span>
                <h3>{b.name}</h3>
                <span className="scientific">{b.scientific}</span>
              </button>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="empty-filter">
              <Leaf />
              <p>No little wonders in this habitat yet.</p>
              <button
                className="text-link"
                onClick={() => {
                  setFilter("All");
                  setHabitat("All habitats");
                }}
              >
                Show all species <ArrowRight size={16} />
              </button>
            </div>
          )}
          <div className="field-note">
            <span>✳</span>
            <p>
              Nature is our greatest artist.
              <br />
              <small>
                Each collectible is an artistic interpretation of a real little
                wonder.
              </small>
            </p>
            <span className="field-note-right">
              LOOK CLOSELY. THERE’S MORE TO SEE.
            </span>
          </div>
        </section>
        <section id="journal" className="journal">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">04 / YOUR COLLECTOR’S JOURNAL</p>
                <h2>
                  Little by little,
                  <br />
                  <em>a world of your own.</em>
                </h2>
              </div>
              <div className="total-progress">
                <span>
                  {collected.length}
                  <small> / 11</small>
                </span>
                <p>LITTLE WONDERS DISCOVERED</p>
                <div className="progress-track">
                  <div style={{ width: `${(collected.length / 11) * 100}%` }} />
                </div>
              </div>
            </div>
            <div className="journal-controls">
              <div className="segmented">
                {(["Moth", "Beetle"] as Category[]).map((c) => (
                  <button
                    key={c}
                    className={journal === c ? "active" : ""}
                    onClick={() => setJournal(c)}
                    aria-pressed={journal === c}
                  >
                    {c} collection{" "}
                    <small>
                      {
                        collected.filter(
                          (id) => bugs.find((b) => b.id === id)?.category === c,
                        ).length
                      }
                      /{c === "Moth" ? 6 : 5}
                    </small>
                  </button>
                ))}
              </div>
              <span>Your discoveries, kept safe on this device.</span>
            </div>
            <div className="journal-grid">
              {collectionBugs.map((b, i) => {
                const owned = collected.includes(b.id);
                return (
                  <button
                    className={`journal-slot ${owned ? "owned" : "undiscovered"}`}
                    key={b.id}
                    onClick={() => {
                      if (owned) setDetail(b);
                      else {
                        reset(b.category);
                        document
                          .getElementById("mystery")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    aria-label={
                      owned
                        ? `View collected ${b.name}`
                        : `Undiscovered ${journal} number ${i + 1}; open a blind box`
                    }
                  >
                    <span className="slot-number">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <img src={art(b.id)} alt={owned ? b.name : ""} />
                    <span className="slot-label">
                      {owned ? b.name : "A little mystery"}
                    </span>
                    {owned ? (
                      <Check size={14} />
                    ) : (
                      <span className="slot-question">?</span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="journal-footer">
              <span>
                <BookOpen size={17} /> Every discovery is the start of a story.
              </span>
              <a href="#mystery" className="text-link">
                Discover a little wonder <ArrowUpRight size={16} />
              </a>
            </div>
            {storageError && (
              <p role="status">
                Your browser has blocked local storage. Your journal and bag
                will last for this visit only.
              </p>
            )}
          </div>
        </section>
        <section id="about" className="about section-wrap">
          <div className="about-illustration">
            <div className="about-ring" />
            <Botanical />
            <img
              src={art("luna")}
              alt="Delicate green Luna moth illustration"
            />
            <span className="handwritten">wonder is everywhere.</span>
          </div>
          <div className="about-copy">
            <p className="eyebrow">THE HEART OF MILLIE</p>
            <h2>
              For the beautifully
              <br />
              <em>curious.</em>
            </h2>
            <p>The smallest creatures often hold the greatest wonders.</p>
            <p>
              Millie celebrates the overlooked beauty of insects through little
              ceramic companions, bringing curiosity, art, and nature into
              everyday life.
            </p>
            <p>
              A keepsake to treasure. A story to discover.
              <br />A gentle reminder to look a little closer.
            </p>
            <span className="about-signature">
              with wonder, <Logo />
            </span>
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-top">
          <div>
            <a href="#home" aria-label="Millie home">
              <Logo />
            </a>
            <p>
              Stay curious.
              <br />
              Collect little wonders.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <span>WANDER</span>
              <a href="#collections">The collections</a>
              <a href="#discover">Field guide</a>
              <a href="#journal">My collection</a>
            </div>
            <div>
              <span>GET TO KNOW US</span>
              <a href="#about">About Millie</a>
              <button onClick={() => setInfo("A little note on blind boxes")}>
                The blind box experience
              </button>
              <button onClick={() => setInfo("Say hello")}>
                Say hello <ArrowUpRight size={12} />
              </button>
            </div>
          </div>
          <div className="footer-last">
            <span>A LITTLE CURIOSITY GOES A LONG WAY.</span>
            <Botanical />
            <button
              className="social-button"
              aria-label="Millie Instagram information"
              onClick={() => setInfo("Find us in the tiny world")}
            >
              <Instagram size={20} />
            </button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Millie. Little wonders, thoughtfully
            imagined.
          </span>
          <span>A fictional brand · A visual design exploration</span>
          <a href="#home">Back to the top ↑</a>
        </div>
      </footer>
      {toast && (
        <div className="toast" role="status">
          <Check size={16} />
          {toast}
          <button
            className="icon-button"
            aria-label="Dismiss notification"
            onClick={() => setToast("")}
          >
            <X size={15} />
          </button>
        </div>
      )}
      {bagOpen && (
        <Modal label="Shopping bag" drawer onClose={() => setBagOpen(false)}>
          <p className="eyebrow">LITTLE WONDERS, COMING HOME</p>
          <h2>
            Your bag <small>({count})</small>
          </h2>
          {count === 0 ? (
            <div className="empty-bag">
              <ShoppingBag size={45} strokeWidth={1} />
              <h3>A little room for wonder.</h3>
              <p>Your bag is waiting for its first tiny treasure.</p>
              <button
                className="button primary"
                onClick={() => {
                  setBagOpen(false);
                  document
                    .getElementById("collections")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore the collections <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <>
              <div className="bag-items">
                {(["Moth", "Beetle"] as Category[])
                  .filter((c) => bag[c] > 0)
                  .map((c) => (
                    <article className="bag-item" key={c}>
                      <div className={`bag-image ${c.toLowerCase()}`}>
                        <img
                          src={art(c === "Moth" ? "luna" : "hercules")}
                          alt=""
                        />
                      </div>
                      <div>
                        <p className="eyebrow">CERAMIC BLIND BOX</p>
                        <h3>{c} collection</h3>
                        <p>${price}.00 each</p>
                        <div className="quantity">
                          <button
                            aria-label={`Decrease ${c} quantity`}
                            onClick={() => update(c, -1)}
                          >
                            <Minus size={13} />
                          </button>
                          <span>{bag[c]}</span>
                          <button
                            aria-label={`Increase ${c} quantity`}
                            onClick={() => update(c, 1)}
                            disabled={bag[c] >= 99}
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                      <div className="bag-item-end">
                        <button
                          className="icon-button"
                          onClick={() => setBag((b) => ({ ...b, [c]: 0 }))}
                          aria-label={`Remove ${c} collection`}
                        >
                          <X size={17} />
                        </button>
                        <span>${bag[c] * price}.00</span>
                      </div>
                    </article>
                  ))}
              </div>
              <div className="bag-summary">
                <div>
                  <span>Subtotal</span>
                  <strong>${count * price}.00</strong>
                </div>
                <p>A little ceramic companion and species card in every box.</p>
                <button
                  className="button primary"
                  onClick={() => setInfo("Your little wonders are waiting")}
                >
                  Continue to checkout <ArrowRight size={16} />
                </button>
                <p className="prototype-checkout">
                  University design prototype · No payment is collected.
                </p>
              </div>
            </>
          )}
        </Modal>
      )}
      {detail && (
        <Modal
          label={`${detail.name} species card`}
          onClose={() => setDetail(null)}
        >
          <div className={`detail-art ${detail.category.toLowerCase()}`}>
            <span className="eyebrow">
              MILLIE FIELD NOTES / NO.{" "}
              {String(bugs.indexOf(detail) + 1).padStart(2, "0")}
            </span>
            <img src={art(detail.id)} alt={`${detail.name} illustration`} />
            <span className="detail-art-caption">
              A LITTLE WONDER OF THE NATURAL WORLD
            </span>
          </div>
          <div className="detail-copy">
            <p className="eyebrow">
              THE {detail.category.toUpperCase()} COLLECTION
            </p>
            <h2>{detail.name}</h2>
            <i>{detail.scientific}</i>
            <div className="detail-meta">
              <div>
                <span>HABITAT</span>
                <p>{detail.habitat}</p>
              </div>
              <div>
                <span>FOUND IN</span>
                <p>{detail.region}</p>
              </div>
            </div>
            <p>{detail.fact}</p>
            {detail.note && (
              <p className="identity-note">Field note: {detail.note}</p>
            )}
            <div className="detail-bottom">
              <a
                href={detail.source}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Read the nature reference <ArrowUpRight size={14} />
              </a>
              <span>
                {collected.includes(detail.id)
                  ? "✓ In your collection"
                  : "Discover it in a mystery box"}
              </span>
            </div>
          </div>
        </Modal>
      )}
      {shop && (
        <Modal label={`${shop} collection`} onClose={() => setShop(null)}>
          <div className={`shop-modal-art ${shop.toLowerCase()}`}>
            <Package category={shop} />
          </div>
          <div className="detail-copy">
            <p className="eyebrow">
              SERIES {shop === "Moth" ? "01" : "02"} · CERAMIC BLIND BOX
            </p>
            <h2>The {shop.toLowerCase()} collection</h2>
            <p>
              One box. One ceramic companion. One story worth discovering. Meet
              the {shop === "Moth" ? "six night wanderers" : "five tiny jewels"}{" "}
              in this collection.
            </p>
            <div className="shop-lineup">
              {bugs
                .filter((b) => b.category === shop)
                .map((b) => (
                  <button
                    key={b.id}
                    onClick={() => {
                      setShop(null);
                      setDetail(b);
                    }}
                  >
                    <img src={art(b.id)} alt="" />
                    <span>{b.name}</span>
                  </button>
                ))}
            </div>
            <div className="shop-bottom">
              <span>
                ${price}.00 <small>/ blind box</small>
              </span>
              <button
                className="button primary"
                onClick={() => {
                  add(shop);
                  setShop(null);
                  setBagOpen(true);
                }}
              >
                Add to bag <Plus size={17} />
              </button>
            </div>
            <p className="fine-print">
              Each box contains one random design and an educational card.
              Duplicates are possible. Price is illustrative.
            </p>
          </div>
        </Modal>
      )}
      {info && (
        <Modal label={info} onClose={() => setInfo(null)}>
          <div className="info-copy">
            <Sparkles size={32} strokeWidth={1} />
            <p className="eyebrow">A NOTE FROM MILLIE</p>
            <h2>{info}</h2>
            <p>
              {info === "Your little wonders are waiting"
                ? "You’ve reached the end of our shopping prototype. Millie is a fictional brand created for a university visual design project, so orders and payments aren’t available. Your bag will stay here on this device."
                : info === "A little note on blind boxes"
                  ? "Each imagined Millie box holds one surprise ceramic insect and a species card. Designs are random, so duplicates can happen. Try the free virtual unboxing to discover all eleven little wonders and save them to your journal."
                  : info === "Say hello"
                    ? "Millie is a fictional collectible brand made for a university visual design project. There is no live customer service inbox, but there is a whole tiny world here to explore."
                    : "Millie’s social world is still a little seed of an idea. This fictional brand has no official Instagram account linked to the prototype. Stay curious here in the meantime."}
            </p>
            <button className="button primary" onClick={() => setInfo(null)}>
              Keep exploring <ArrowRight size={16} />
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
