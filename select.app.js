import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient()

async function main() {
    // const artists = await prisma.artists.findMany();
    // console.log(artists);

    // const songs = await prisma.songs.findMany();
    // console.log(songs);

    // const songs = await prisma.songs.findUnique(
    //     {
    //         where:{
    //             song_id:1
    //         }
    //     }
    // );
    // console.log(songs);

    // const songs = await prisma.songs.findMany({
    //         where: {
    //             song_id: {
    //                 in:[1,2,3]
    //             }
    //         }
    //     }
    // );

    // const songs = await prisma.songs.findMany({
    //         where: {
    //             song_id: {
    //                 lte:10
    //             }
    //         }
    //     }
    // );

    // const songs = await prisma.songs.findMany({
    //     where:{
    //         genre_id:1
    //     }
    // })
    // const songs = await prisma.songs.findMany({
    //     where: {
    //         release_year: {
    //             // lt:1995
    //             // lte:1995
    //             in: [1991, 1992]
    //         }
    //     }
    // })

    // const songs = await prisma.songs.findMany({
    //     where: {
    //         AND:{
    //             release_year:{
    //                 in:[1991,1992]
    //             },
    //             genre_id:4
    //         }
    //     }
    // })
    //select * from songs where release_year in (1991,1992)


    // const songs = await prisma.songs.findMany({
    //         where: {
    //             song_id: {
    //                 in:[1,2,3]
    //             }
    //         },
    //         include:{
    //             Artists:true,
    //             // Genres:true
    //         }
    //     }
    // );


    //find all songs by Artist Nirvana

    // const songs = await prisma.songs.findMany({
    //     where: {
    //         Artists: {
    //             artist_name: "Nirvana"
    //         }
    //     },
    // });

    //find all songs by Nirvana and Green Day
    const songs = await prisma.songs.findMany({
        where: {
            OR: [
                {
                    Artists: {
                        artist_name: "Nirvana"
                    }
                },
                {
                    Artists: {
                        artist_name: "Green Day"
                    }
                }
            ]
        },
    });
    console.log(songs);
    // console.log(songs[0].song_name, songs[0].Artists.artist_name);


}

main()
    .catch((e) => { console.log(e) })
    .finally(async()=>{
        await prisma.$disconnect()
    })
