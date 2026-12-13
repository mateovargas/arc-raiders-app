import { useCallback, useEffect, useState } from 'react';
import { connect } from 'react-redux'

import type { Arc } from './types';
import { fetchArcData } from "../../actions";
import CardGrid from "../../components/CardGrid/CardGrid";
import ArcDetail from './ArcDetail';

interface ArcProps {
    fetchArcData: () => void;
    arc: Arc[];
}

const Arc = ({ fetchArcData, arc }: ArcProps) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);

    useEffect(() => {
        fetchArcData();
    }, [fetchArcData]);

    const selectedArc = arc.find((a) => a.id === selectedId);
    const closeDetail = useCallback(() => setSelectedId(null), []);

    return (
        <>
            <CardGrid
                heading="Arc"
                items={arc}
                onItemClick={(item) => setSelectedId(item.id)}
            />
            {selectedArc && (
                <ArcDetail key={selectedArc.id} arc={selectedArc} onClose={closeDetail} />
            )}
        </>
    )
}

const mapStateToProps = (state: { arc: Arc[] }) => ({
    arc: state.arc
})

export default connect(mapStateToProps, { fetchArcData })(Arc)
