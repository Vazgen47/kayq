import React, { createContext, useContext, useState } from "react";

const BlogContext = createContext();

const initialBlogData = [
  {
    id: 1,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlKDBsPh2RqlSHBSAy8XgI8FgJpXHGQ7yEZA&s",
    name: "Web Development",
    content:
      "Web development-ը ժամանակակից բիզնեսի հիմքն է։ Մենք ստեղծում ենք բարդ ֆունկցիոնալով կայքեր՝ օգտագործելով React, Node.js և այլ առաջատար տեխնոլոգիաներ...",
    likes: 120,
    followers: 980
  },
  {
    id: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvqL-oTkaPr555gZPIqwGlPyHFv0ZAWxWr4w&s",
    name: "App Development",
    content:
      "Մոբայլ հավելվածները թույլ են տալիս լինել հաճախորդի կողքին 24/7: Մենք մշակում ենք iOS և Android հավելվածներ Flutter և React Native հարթակներում...",
    likes: 210,
    followers: 1430
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    name: "SMM Strategy",
    content:
      "Սոցիալական մեդիա մարքեթինգը միայն նկար տեղադրելը չէ։ Դա ռազմավարություն է, որը բրենդը դարձնում է ճանաչելի և վստահելի...",
    likes: 175,
    followers: 860
  },
  {
    id: 7,
    img: "https://images.unsplash.com/photo-1626785774573-4b799315345d",
    name: "Graphic Design",
    content:
      "Լավ դիզայնը լռակյաց դեսպան է ձեր բրենդի համար։ Մենք ստեղծում ենք լոգոներ և վիզուալ կոնտենտ...",
    likes: 95,
    followers: 620
  },
  {
    id: 8,
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    name: "Targeted Advertising",
    content:
      "Տարգետավորված գովազդը թույլ է տալիս գտնել հենց այն մարդկանց, ովքեր պատրաստ են գնել ձեր ապրանքը...",
    likes: 160,
    followers: 1100
  },
  {
    id: 9,
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f",
    name: "Motion Graphics",
    content:
      "Motion Design-ը գրավում է ուշադրությունը մի քանի անգամ ավելի արագ։ Մենք ստեղծում ենք անիմացիոն հոլովակներ...",
    likes: 130,
    followers: 740
  }
];

export const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState(initialBlogData);

  // 👍 Like ավելացնելու ֆունկցիա
  const likeBlog = (id) => {
    setBlogs((prev) =>
      prev.map((blog) =>
        blog.id === id ? { ...blog, likes: blog.likes + 1 } : blog
      )
    );
  };

  return (
    <BlogContext.Provider value={{ blogs, likeBlog }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlogData = () => {
  return useContext(BlogContext);
};
