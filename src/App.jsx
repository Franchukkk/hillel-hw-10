import { useEffect, useState } from "react";
import AlbumSidebar from "./components/AlbumSidebar";
import PhotoGrid from "./components/PhotoGrid";
import PhotoModal from "./components/PhotoModal";
import "./App.css";

const App = () => {
    const [albums, setAlbums] = useState([]);
    const [loadingAlbums, setLoadingAlbums] = useState(false);
    const [errorAlbums, setErrorAlbums] = useState(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedAlbumId, setSelectedAlbumId] = useState(null);

    const [photosCache, setPhotosCache] = useState({});
    const [selectedPhotos, setSelectedPhotos] = useState([]);
    const [loadingPhotos, setLoadingPhotos] = useState(false);
    const [errorPhotos, setErrorPhotos] = useState(null);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

    const openModal = (index) => {
        setCurrentPhotoIndex(index);
        setIsModalOpen(true);
    };

    const closeModal = () => setIsModalOpen(false);


    useEffect(() => {
        fetchAlbums();
    }, []);

    useEffect(() => {
        if (selectedAlbumId) {
            loadPhotos(selectedAlbumId);
        }
    }, [selectedAlbumId]);

    const fetchAlbums = async () => {
        try {
            setLoadingAlbums(true);
            const res = await fetch("https://jsonplaceholder.typicode.com/albums");
            const data = await res.json();
            setAlbums(data);
        } catch (err) {
            setErrorAlbums("Помилка завантаження альбомів");
        } finally {
            setLoadingAlbums(false);
        }
    };

    const loadPhotos = async (albumId) => {
        if (photosCache[albumId]) {
            setSelectedPhotos(photosCache[albumId]);
            return;
        }

        try {
            setLoadingPhotos(true);
            const res = await fetch(
                `https://jsonplaceholder.typicode.com/photos?albumId=${albumId}`
            );
            let data = await res.json();

            data = data.map(item => ({
                ...item,
                url: item.url.replace("https://via.placeholder.com", "https://dummyimage.com"),
                thumbnailUrl: item.thumbnailUrl.replace("https://via.placeholder.com", "https://dummyimage.com")
            }));

            setPhotosCache(prev => ({ ...prev, [albumId]: data }));
            setSelectedPhotos(data);
        } catch (err) {
            setErrorPhotos("Помилка завантаження фото");
        } finally {
            setLoadingPhotos(false);
        }
    };


    const filteredAlbums = albums.filter((album) =>
        album.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="app-layout">
            <div className="sidebar">
                <AlbumSidebar
                    albums={filteredAlbums}
                    loading={loadingAlbums}
                    error={errorAlbums}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    selectedAlbumId={selectedAlbumId}
                    setSelectedAlbumId={setSelectedAlbumId}
                />
            </div>

            <div className="content">
                <PhotoGrid
                    photos={selectedPhotos}
                    loading={loadingPhotos}
                    error={errorPhotos}
                    onPhotoClick={(index) => openModal(index)}
                />


            </div>

            <PhotoModal
                isOpen={isModalOpen}
                closeModal={closeModal}
                photos={selectedPhotos}
                currentIndex={currentPhotoIndex}
                setCurrentIndex={setCurrentPhotoIndex}
            />

        </div>
    );
};

export default App;
