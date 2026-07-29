import Section1 from "./components/section1/Section1";
import Section2 from "./components/section2/Section2";

const App = () => {
  const users = [
    {
      img:'https://images.unsplash.com/photo-1542767352-e98201e84ed8?q=80&w=1965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:' "People looking for banking services.",',
      Tag:'Satisfied', 
      color:'blue',
    },
     {
      img:'https://plus.unsplash.com/premium_photo-1661765873819-2dd94bd32016?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:"Users who don't get enough financial products.",
      Tag:'Underserved', 
      color:'green',
    },
     {
      img:'https://images.unsplash.com/photo-1752170080622-18196de87763?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
      intro: "People with limited access to banking.",
      Tag:'Underbanked', 
      color:'orange',
    }
  ]
  return (
    <>
      <Section1 users={users} />
      <Section2 />
    </>
  );
};

export default App;