import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient()

async function main() {
    // const newGenre = await prisma.genres.create({
    //     data: {
    //         genre_name: "Rock n Roll"
    //     }
    // })

    // await prisma.genres.update({
    //     where:{genre_id:12},
    //     data:{
    //         genre_name:"Rock-n-Roll"
    //     }
    // })

    // await prisma.genres.delete({
    //     where: {
    //         genre_id: 12
    //     }
    // })
    // const genres = await prisma.genres.findMany()
    // console.log(genres);

    // console.log(newGenre)
    // const newSong = await prisma.songs.create({
    //     data:{
    //         song_name:"ABCD",
    //         artist_id:1,
    //         genre_id:8,
    //         release_year:1997
    //     }
    // })

    //insert a new Song for Artist Nirvana and Genre Pop
    // const newSong = await prisma.songs.create({
    //     data:{
    //         song_name:"XYZ",
    //         release_year:1997,
    //         Artists:{
    //             connect:{
    //                 artist_name:"Nirvana"
    //             }
    //         },
    //         Genres:{
    //             connect:{
    //                 genre_name:"Pop"
    //             }
    //         }
    //     },
    //     include:{
    //         Artists:true,
    //         Genres:true
    //     }
    // })
    // const newSong = await addNewSong("XYZXYZ","Nirvana","Pop")

    //add a new song and create a new artist at the same time
    // const newSong = await prisma.songs.create({
    //     data:{
    //         song_name:"ABCDEFG",
    //         release_year:1997,
    //         Genres:{
    //             connect:{
    //                 genre_id:2
    //             }
    //         },  
    //         Artists:{
    //             create:{
    //                 artist_name:"Awesome Artist"
    //             }
    //         }
    //     },
    //     include:{
    //         Artists:true,
    //         Genres:true
    //     }
    // })
    // console.log(newSong);
    // const artists = await prisma.artists.createMany({
    //     data:[
    //         {artist_name:"A1"},
    //         {artist_name:"A2"},
    //         {artist_name:"A3"},
    //     ]
    // })
    // console.log(artists);
    // await prisma.artists.deleteMany({
    //     where:{
    //         artist_name:{
    //             in:['A1','A2','A3']
    //         }
    //     }
    // })

    

    // await prisma.$transaction([
    //     prisma.genres.create({
    //         data:{
    //             genre_name:"X1"
    //         }
    //     }),
    //     prisma.artists.create({
    //         data:{
    //             artist_name:"A1"
    //         }
    //     }),
    // ])
    
    // const artists = await prisma.artists.findMany();
    // console.log(artists);
}

async function addNewSong(name, artist, genre){
    const newSong = await prisma.songs.create({
        data:{
            song_name:name,
            release_year:1997,
            Artists:{
                connect:{
                    artist_name:artist
                }
            },
            Genres:{
                connect:{
                    genre_name:genre
                }
            }
        },
        include:{
            Artists:true,
            Genres:true
        }
    })
    return newSong
}

main()
    .catch((e) => { console.log(e) })
    .finally(async () => {
        await prisma.$disconnect()
    })

