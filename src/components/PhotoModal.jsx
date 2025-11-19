import { Modal, Button } from "rsuite";

const PhotoModal = ({
                        isOpen,
                        closeModal,
                        photos,
                        currentIndex,
                        setCurrentIndex
                    }) => {
    if (!photos || photos.length === 0) return null;

    const photo = photos[currentIndex];

    const nextPhoto = () => {
        setCurrentIndex((prev) =>
            prev + 1 < photos.length ? prev + 1 : 0
        );
    };

    const prevPhoto = () => {
        setCurrentIndex((prev) =>
            prev - 1 >= 0 ? prev - 1 : photos.length - 1
        );
    };

    return (
        <Modal open={isOpen} onClose={closeModal} size="md">
            <Modal.Header>
                <Modal.Title>{photo.title}</Modal.Title>
            </Modal.Header>

            <Modal.Body style={{ textAlign: "center" }}>
                <img
                    src={photo.url}
                    alt={photo.title}
                    style={{ width: "100%", borderRadius: 8 }}
                />
            </Modal.Body>

            <Modal.Footer style={{ display: "flex", justifyContent: "space-between" }}>
                <Button onClick={prevPhoto}>Prev</Button>
                <Button appearance="primary" onClick={nextPhoto}>
                    Next
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default PhotoModal;
