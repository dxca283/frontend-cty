import Footer from "./Footer";

const FrontEndLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {children}
      <Footer />
    </>
  );
};

export default FrontEndLayout;
