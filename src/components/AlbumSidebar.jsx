import { Input, List, Loader, Message } from "rsuite";

const AlbumSidebar = ({
                          albums,
                          loading,
                          error,
                          searchQuery,
                          setSearchQuery,
                          selectedAlbumId,
                          setSelectedAlbumId
                      }) => {
    return (
        <div style={{ padding: 12 }}>
            <Input
                placeholder="Пошук альбомів..."
                value={searchQuery}
                onChange={setSearchQuery}
            />

            {loading && <Loader center />}

            {error && (
                <Message showIcon type="error" style={{ marginTop: 10 }}>
                    {error}
                </Message>
            )}

            {!loading && !error && (
                <List bordered hover style={{ marginTop: 12 }}>
                    {albums.map((album) => (
                        <List.Item
                            key={album.id}
                            style={{
                                background:
                                    selectedAlbumId === album.id ? "#e5f3ff" : "transparent",
                                cursor: "pointer"
                            }}
                            onClick={() => setSelectedAlbumId(album.id)}
                        >
                            {album.title}
                        </List.Item>
                    ))}
                </List>
            )}
        </div>
    );
};

export default AlbumSidebar;
