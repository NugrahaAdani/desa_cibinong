import Banner from "../components/banner";
import Footer from "../components/footer";
import Nav from "../components/nav";

export default function Sejarah(){
    return(
    <main className="min-h-screen">
        <Nav />
        <Banner sectionTitle="Sejarah" />
    
        <section className="relative z-10 flex w-full flex-col items-center gap-6 bg-soft-background px-4 py-8 sm:px-6">
            <div className="w-full max-w-6xl rounded-3xl bg-white shadow-[0_2px_16px_6px_rgba(0,0,0,0.2)] p-10">
                <div className="flex flex-col items-center">
                    <h2 className="mb-5 text-center font-poppins text-2xl sm:text-3xl font-bold text-dark-green">
                        Sejarah Desa Cibinong
                    </h2>
                    <div className="bg-golden-yellow h-[3px] w-48 sm:w-94 -mt-4 mb-8 sm:mb-12"/>
                </div>
                <p className="text-justify text-xs sm:text-lg leading-loose text-text-dark">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.
                    Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.
                </p>
            </div>
        </section>

        <Footer/>
    </main>
    )
}