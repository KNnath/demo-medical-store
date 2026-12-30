import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
import { FadeReveal } from "./MotionPrimitives";
import "./CategorySection.css";

export default function CategorySection() {
  const [rx, vitamins, personal, firstAid, baby, equipment] = categories;

  return (
    <section id="categories" className="category-section">
      <div className="container">
        <FadeReveal>
          <div className="section-header section-header-row">
            <div>
              <span className="eyebrow">Curated Departments</span>
              <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                Organized by clinical purpose.
              </h2>
            </div>
            <Link href="/shop" className="btn btn-ghost">
              View All Departments <ArrowRight size={15} />
            </Link>
          </div>
        </FadeReveal>

        <div className="cat-bento">
          {/* 1. Tall Featured Card */}
          <Link href={`/shop?category=${rx.slug}`} className="cat-card-tall">
            <div className="cat-tall-media">
              <Image
                src={rx.image}
                alt={rx.name}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="cat-img"
              />
            </div>
            <div className="cat-tall-body">
              <div>
                <span className="cat-badge">{rx.badge} · {rx.itemCount} Items</span>
                <h3 className="cat-name" style={{ fontSize: "1.5rem", marginTop: "0.45rem" }}>
                  {rx.name}
                </h3>
                <p className="cat-desc" style={{ marginTop: "0.55rem" }}>
                  {rx.description}
                </p>
              </div>
              <span className="cat-link-line">
                Explore Prescription Care <ArrowRight size={14} />
              </span>
            </div>
          </Link>

          {/* 2. Wide Editorial Card */}
          <Link href={`/shop?category=${vitamins.slug}`} className="cat-card-wide">
            <div className="cat-wide-body">
              <div>
                <span className="cat-badge">{vitamins.badge} · {vitamins.itemCount} Items</span>
                <h3 className="cat-name" style={{ fontSize: "1.4rem", marginTop: "0.4rem" }}>
                  {vitamins.name}
                </h3>
                <p className="cat-desc" style={{ marginTop: "0.5rem" }}>
                  {vitamins.description}
                </p>
              </div>
              <span className="cat-link-line">
                Browse Micronutrients <ArrowRight size={14} />
              </span>
            </div>
            <div className="cat-wide-media">
              <Image
                src={vitamins.image}
                alt={vitamins.name}
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="cat-img"
              />
            </div>
          </Link>

          {/* 3. Personal Care */}
          <Link
            href={`/shop?category=${personal.slug}`}
            className="cat-card-square"
            style={{ gridColumn: "span 4" }}
          >
            <div className="cat-square-media">
              <Image
                src={personal.image}
                alt={personal.name}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="cat-img"
              />
            </div>
            <div className="cat-square-body">
              <span className="cat-badge">{personal.badge}</span>
              <h3 className="cat-name">{personal.name}</h3>
              <p className="cat-desc">{personal.tagline}</p>
            </div>
          </Link>

          {/* 4. First Aid */}
          <Link href={`/shop?category=${firstAid.slug}`} className="cat-card-square">
            <div className="cat-square-media">
              <Image
                src={firstAid.image}
                alt={firstAid.name}
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="cat-img"
              />
            </div>
            <div className="cat-square-body">
              <span className="cat-badge">{firstAid.badge}</span>
              <h3 className="cat-name">{firstAid.name}</h3>
              <p className="cat-desc">{firstAid.tagline}</p>
            </div>
          </Link>

          {/* 5. Baby Care */}
          <Link href={`/shop?category=${baby.slug}`} className="cat-card-row">
            <div className="cat-row-media">
              <Image
                src={baby.image}
                alt={baby.name}
                fill
                sizes="150px"
                className="cat-img"
              />
            </div>
            <div className="cat-row-body">
              <span className="cat-badge">{baby.badge} · {baby.itemCount} Items</span>
              <h3 className="cat-name">{baby.name}</h3>
              <p className="cat-desc">{baby.tagline}</p>
            </div>
          </Link>

          {/* 6. Medical Equipment */}
          <Link href={`/shop?category=${equipment.slug}`} className="cat-card-row">
            <div className="cat-row-media">
              <Image
                src={equipment.image}
                alt={equipment.name}
                fill
                sizes="150px"
                className="cat-img"
              />
            </div>
            <div className="cat-row-body">
              <span className="cat-badge">{equipment.badge} · {equipment.itemCount} Items</span>
              <h3 className="cat-name">{equipment.name}</h3>
              <p className="cat-desc">{equipment.tagline}</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
