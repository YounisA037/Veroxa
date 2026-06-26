import "./Techstack.css";

const ROW1 = [
  {
    cls: "harverwell", name: "Harverwell", logo: null,
    customIcon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="7" height="20" rx="2" fill="#22c55e"/>
        <rect x="13" y="2" width="9" height="8" rx="2" fill="#22c55e"/>
        <rect x="13" y="14" width="9" height="8" rx="2" fill="#22c55e"/>
      </svg>
    ),
  },
  { cls:"meta",      name:"Meta",      logo:"https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg", wide:true },
  { cls:"google",    name:"Google",    logo:"https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",          wide:true },
  { cls:"shopify",   name:"shopify",   logo:"https://upload.wikimedia.org/wikipedia/commons/0/0e/Shopify_logo_2018.svg",         wide:true },
  { cls:"pinterest", name:"Pinterest", logo:"https://upload.wikimedia.org/wikipedia/commons/3/35/Pinterest_Logo.svg",            wide:true },
  { cls:"wordpress", name:"WordPress", logo:"https://upload.wikimedia.org/wikipedia/commons/9/98/WordPress_blue_logo.svg",       wide:false },
  { cls:"hubspot",   name:"HubSpot",   logo:"https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg",              wide:true },
];

const ROW2 = [
  { cls:"stripe",  name:"stripe",  logo:"https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg", wide:true },
  { cls:"openai",  name:"OpenAI",  logo:"https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg",                  wide:true },
  { cls:"zapier",  name:"..zapier",logo:"https://upload.wikimedia.org/wikipedia/commons/f/fd/Zapier_logo.svg",                  wide:true },
  { cls:"aws",     name:"aws",     logo:"https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",     wide:true },
  { cls:"azure",   name:"Azure",   logo:"https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg",              wide:false },
  { cls:"react",   name:"React",   logo:"https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",                   wide:false },
  { cls:"next",    name:"NEXT.js", logo:"https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg",                  wide:true, invert:true },
];

function Card({ cls, name, logo, wide, customIcon, invert }) {
  return (
    <div className={`ts2__card ${cls}`}>
      {customIcon ? (
        <>
          {customIcon}
          <span className="ts2__card-name">{name}</span>
        </>
      ) : logo ? (
        <img
          src={logo}
          alt={name}
          className={wide ? "logo-wide" : "logo-img"}
          style={invert ? { filter:"invert(1) brightness(2)" } : {}}
          onError={(e) => { e.target.style.display="none"; }}
        />
      ) : (
        <span className="ts2__card-name">{name}</span>
      )}
      {/* show text label next to small icon logos */}
      {!customIcon && !wide && logo && (
        <span className="ts2__card-name">{name}</span>
      )}
    </div>
  );
}

export default function TechStack2() {
  return (
    <section className="ts2">
      <div className="ts2__glow-left" />
      <div className="ts2__glow-right" />
      <div className="ts2__glow-bottom" />

      <div className="ts2__label">
        <div className="ts2__label-line" />
        <div className="ts2__label-dot" />
        <span className="ts2__label-text">Trusted Technology Stack</span>
        <div className="ts2__label-dot" />
        <div className="ts2__label-line r" />
      </div>

      <div className="ts2__body">
        <div className="ts2__row ts2__row1">
          {ROW1.map((item) => <Card key={item.cls} {...item} />)}
        </div>
        <div className="ts2__row ts2__row2">
          {ROW2.map((item) => <Card key={item.cls} {...item} />)}
        </div>
      </div>

      <div className="ts2__reflection">
        {ROW2.map((item) => (
          <div key={item.cls} className="ts2__refl-card" />
        ))}
      </div>
    </section>
  );
}
