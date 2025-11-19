import { Loader, Message, Grid, Row, Col, Button, Placeholder } from "rsuite";
import { useState } from "react";

const { Paragraph } = Placeholder;

const PhotoGrid = ({ photos, loading, error, onPhotoClick }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const photosPerPage = 20;

    const totalPages = Math.ceil((photos || []).length / photosPerPage);
    const paginatedPhotos = photos.slice(
        (currentPage - 1) * photosPerPage,
        currentPage * photosPerPage
    );

    if (loading) {
        return (
            <Grid fluid>
                <Row gutter={16}>
                    {Array.from({ length: 12 }).map((_, idx) => (
                        <Col xs={8} sm={6} md={4} lg={3} key={idx}>
                            <Paragraph graph="square" active />
                        </Col>
                    ))}
                </Row>
            </Grid>
        );
    }

    if (error)
        return (
            <Message type="error" showIcon>
                {error}
            </Message>
        );

    if (!photos || photos.length === 0) return <p>Виберіть альбом, щоб побачити фото.</p>;

    return (
        <div>
            <Grid fluid>
                <Row gutter={16}>
                    {paginatedPhotos.map((photo, index) => (
                        <Col xs={8} sm={6} md={4} lg={3} key={photo.id}>
                            <img
                                src={photo.thumbnailUrl}
                                alt={photo.title}
                                onClick={() => onPhotoClick((currentPage - 1) * photosPerPage + index)}
                                style={{ width: "100%", borderRadius: 8, cursor: "pointer" }}
                            />
                        </Col>
                    ))}
                </Row>
            </Grid>

            <div style={{ marginTop: 12, textAlign: "center" }}>
                <Button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                    style={{ marginRight: 8 }}
                >
                    Prev
                </Button>
                <span>{currentPage} / {totalPages}</span>
                <Button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                    style={{ marginLeft: 8 }}
                >
                    Next
                </Button>
            </div>
        </div>
    );
};

export default PhotoGrid;
