import { motion } from "framer-motion";
import Robot from "../assets/Robot.png"
import "./Blog.css";

const featuredPost = {
  tag: "AI & Automation",
  date: "June 18, 2025",
  title: "How AI Automation Is Replacing Manual Workflows in 2025",
  desc: "Businesses that automate repetitive workflows are growing 3x faster than those that don't. In this post, we break down the top AI automation strategies that are transforming operations across industries — from lead qualification to customer support and beyond.",
  readTime: "8 min read",
  icon: "🤖",
};

const posts = [
  {
    id: 1,
    tag: "SaaS Development",
    date: "June 10, 2025",
    title: "From Idea to SaaS: The Complete Development Roadmap",
    desc: "Everything you need to know before building your SaaS product — architecture, tech stack, billing, and scaling strategies that actually work.",
    readTime: "6 min read",
    icon: "☁️",
  },
  {
    id: 2,
    tag: "Performance Marketing",
    date: "May 28, 2025",
    title: "Why Your Google Ads Are Losing Money (And How to Fix It)",
    desc: "Most businesses waste 40–60% of their ad budget on poor targeting and weak creatives. Here's a data-driven framework to fix your campaigns fast.",
    readTime: "5 min read",
    icon: "📊",
  },
  {
    id: 3,
    tag: "CRM & Automation",
    date: "May 15, 2025",
    title: "GoHighLevel vs HubSpot: Which CRM Is Right for Your Business?",
    desc: "A detailed comparison of the two most powerful CRM platforms — features, pricing, automation capabilities, and which one fits your business model.",
    readTime: "7 min read",
    icon: "👥",
  },
  {
    id: 4,
    tag: "AI & Automation",
    date: "May 5, 2025",
    title: "Building an AI Chatbot That Actually Converts Leads",
    desc: "Not all AI chatbots are created equal. Learn how to build a lead-qualifying AI assistant that books calls, answers questions, and nurtures prospects 24/7.",
    readTime: "6 min read",
    icon: "✨",
  },
  {
    id: 5,
    tag: "SaaS Development",
    date: "April 22, 2025",
    title: "Multi-Tenant Architecture: The Right Way to Build Scalable SaaS",
    desc: "Single-tenant vs multi-tenant — what's the difference, which is better for your product, and how to implement it without breaking your app as you scale.",
    readTime: "9 min read",
    icon: "🏗️",
  },
  {
    id: 6,
    tag: "Performance Marketing",
    date: "April 10, 2025",
    title: "Meta Ads in 2025: What's Working and What's Dead",
    desc: "The Meta algorithm changed dramatically in 2025. Here's what top advertisers are doing differently — from creative strategy to audience targeting and budgeting.",
    readTime: "5 min read",
    icon: "📱",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export default function Blog() {
  return (
    <section id="blog" className="blog-section">
      <div className="blog-container">

        {/* Heading Row */}
        <motion.div {...fadeUp(0)} className="blog-heading-row">
          <div>
            <p className="blog-eyebrow">Blog & Insights</p>
            <h2 className="blog-title">
              Expert Insights,
              <br />
              <span>Real Strategies</span>
            </h2>
          </div>
          <a href="#blog" className="blog-view-all">
            View All Posts →
          </a>
        </motion.div>

        {/* Featured Post */}
        <motion.div {...fadeUp(0.1)} className="blog-featured">
          <div className="featured-left">
            <div className="featured-meta">
              <span className="post-tag featured-badge">Featured</span>
              <span className="post-tag">{featuredPost.tag}</span>
              <span className="post-date">{featuredPost.date}</span>
            </div>
            <h3 className="featured-title">{featuredPost.title}</h3>
            <p className="featured-desc">{featuredPost.desc}</p>
            <a href="#blog" className="featured-read-more">
              Read Article →
            </a>
          </div>

          <div className="featured-image">
            <img
    src={Robot}
    alt="AI Automation"
    className="featured-img"
  />
            <span className="featured-image-label">{featuredPost.readTime}</span>
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div className="blog-grid">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              {...fadeUp(0.1 + i * 0.07)}
              className="blog-card"
            >
              <div className="blog-card-meta">
                <span className="post-tag">{post.tag}</span>
                <span className="post-date">{post.date}</span>
              </div>

              <h3 className="blog-card-title">{post.title}</h3>
              <p className="blog-card-desc">{post.desc}</p>

              <div className="blog-card-footer">
                <span className="blog-read-time">{post.readTime}</span>
                <span className="blog-arrow">→</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div {...fadeUp(0.4)} className="blog-bottom-cta">
          <p>Stay ahead with the latest tech and growth insights.</p>
          <a href="#blog" className="blog-cta-btn">
            Explore All Articles →
          </a>
        </motion.div>

      </div>
    </section>
  );
}
