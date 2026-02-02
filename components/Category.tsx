'use client';
import { useState, useEffect } from 'react';
import { category } from "../types/category";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel"

export function Category() {
    const [activeCategory, setActiveCategory] = useState<string>(category.pizza);

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0
        };

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const categoryId = entry.target.getAttribute('data-category');
                    if (categoryId) {
                        setActiveCategory(categoryId);
                    }
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        Object.values(category).forEach((value) => {
            const element = document.getElementById(value);
            if (element) {
                observer.observe(element);
            }
        });

        return () => observer.disconnect();
    }, []);

    const scrollToCategory = (key: string) => {
        const element = document.getElementById(key);
        console.log(key);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="sticky top-20 bg-black/95 z-40 w-full border-b border-white/10 shadow-lg shadow-black/50">
            <div className="container mx-auto px-4 py-3">
                <Carousel
                    opts={{
                        align: "start",
                        dragFree: true,
                        containScroll: "trimSnaps",
                    }}
                    className="w-full"
                >
                    <CarouselContent className="m-auto lg:w-fit">
                        {
                            Object.entries(category).map(([key, value]) => (
                                <CarouselItem key={key} className="pl-2 md:pl-4 basis-auto">
                                    <button
                                        type="button"
                                        className={`font-bold text-sm md:text-lg whitespace-nowrap px-4 py-2 rounded-full transition-all duration-300 ${activeCategory === value
                                            ? "bg-linear-to-r from-yellow-400 to-yellow-600 text-black shadow-lg shadow-yellow-500/20"
                                            : "bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white"
                                            }`}
                                        onClick={() => scrollToCategory(value)}
                                    >
                                        {value.toUpperCase()}
                                    </button>
                                </CarouselItem>
                            ))
                        }
                    </CarouselContent>
                </Carousel>
            </div>
        </section>
    )
}