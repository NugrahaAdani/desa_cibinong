import Image from "next/image";
import { UserRound } from "lucide-react";

export type ProfilLembagaMember = {
    id: string | number;
    name: string;
    position: string;
    photo?: string;
};

type CardProfilLembagaProps = {
    title: string;
    members: ProfilLembagaMember[];
    ariaLabel?: string;
};

export default function CardProfilLembaga({
    title,
    members,
    ariaLabel = `Daftar ${title.toLowerCase()}, geser horizontal untuk melihat lainnya`,
}: CardProfilLembagaProps) {
    return (
        <div>
            <h2 className="mt-6 font-poppins text-lg font-bold text-dark-green sm:text-xl">
                {title}
            </h2>

            <div
                className="hide-scrollbar -mx-4 mt-4 overflow-x-auto px-4 pb-3 scroll-smooth sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
                role="region"
                aria-label={ariaLabel}
                tabIndex={0}
            >
                <div className="flex w-max snap-x snap-mandatory gap-4">
                    {members.map((member) => (
                        <article
                            key={member.id}
                            className="w-60 shrink-0 snap-start overflow-hidden rounded-2xl border border-dark-green/15 bg-white shadow-[0_7px_18px_rgba(7,94,59,0.12)] sm:w-64"
                        >
                            <div className="flex h-48 items-center justify-center overflow-hidden bg-soft-background">
                                {member.photo ? (
                                    <Image
                                        src={member.photo}
                                        alt={`Foto ${member.name}`}
                                        width={256}
                                        height={192}
                                        className="size-full object-cover"
                                    />
                                ) : (
                                    <div className="flex size-full flex-col items-center justify-center gap-2 text-dark-green/55">
                                        <UserRound aria-hidden="true" className="size-16" strokeWidth={1.5} />
                                        <span className="text-xs font-medium">Foto belum tersedia</span>
                                    </div>
                                )}
                            </div>
                            <div className="px-4 py-4">
                                <p className="font-poppins text-base font-bold leading-snug text-dark-green">
                                    {member.name}
                                </p>
                                <p className="mt-1 text-sm font-medium text-primary-green">
                                    {member.position}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
