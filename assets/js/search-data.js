// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-cv",
          title: "CV",
          description: "A brief overview of my CV; for the full version, please refer to the PDF.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-resources",
          title: "Resources",
          description: "On this page, I gather and share a curated list of resources—books, articles, tools, websites, and ideas—that have inspired me, deepened my understanding, or simply sparked my curiosity. These are the things I truly enjoy and wholeheartedly recommend to others. If you know of any resources that should be added or have suggestions to make this collection better, I warmly invite you to get in touch and share your favorites!",
          section: "Navigation",
          handler: () => {
            window.location.href = "/resources/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-successfully-defended-my-master-s-thesis-at-eth-zurich",
          title: 'Successfully defended my Master’s thesis at ETH Zurich.',
          description: "",
          section: "News",},{id: "news-started-a-new-position-as-research-assistant-at-the-kof-lab-eth-zurich",
          title: 'Started a new position as Research Assistant at the KOF Lab, ETH Zurich....',
          description: "",
          section: "News",},{id: "news-started-my-new-role-as-a-research-associate-at-the-grothendieck-institute",
          title: 'Started my new role as a Research Associate at the Grothendieck Institute.',
          description: "",
          section: "News",},{id: "news-started-a-new-position-as-research-assistant-at-the-sml-group-eth-zurich-with-fanny-yang",
          title: 'Started a new position as Research Assistant at the SML Group, ETH Zurich...',
          description: "",
          section: "News",},{id: "news-i-just-started-my-phd-in-the-statistical-machine-learning-group-eth-zurich-under-the-supervision-of-fanny-yang-i-am-very-happy",
          title: 'I just started my PhD in the Statistical Machine Learning Group, ETH Zurich...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
