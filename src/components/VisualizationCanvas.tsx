import React from 'react';
import { VisualState } from '../types';
import { ArrayVisualizer } from './visualizers/ArrayVisualizer';
import { TreeVisualizer } from './visualizers/TreeVisualizer';
import { GraphVisualizer } from './visualizers/GraphVisualizer';
import { LinkedListVisualizer } from './visualizers/LinkedListVisualizer';
import { DPTableVisualizer } from './visualizers/DPTableVisualizer';
import { StackQueueVisualizer } from './visualizers/StackQueueVisualizer';
import { HashMapVisualizer } from './visualizers/HashMapVisualizer';
import { GridMatrixVisualizer } from './visualizers/GridMatrixVisualizer';
import { IntervalVisualizer } from './visualizers/IntervalVisualizer';

interface VisualizationCanvasProps {
  visualState: VisualState;
  title: string;
}

export const VisualizationCanvas: React.FC<VisualizationCanvasProps> = ({
  visualState,
  title
}) => {
  const {
    primaryType,
    array,
    secondaryArray,
    pointers,
    window: slidingWindow,
    stack,
    queue,
    treeNodes,
    treeRootId,
    graphNodes,
    graphEdges,
    linkedListNodes,
    dpGrid,
    dpRowLabels,
    dpColLabels,
    dpFormula,
    hashMap,
    hashSet,
    grid,
    intervals
  } = visualState;

  // Render primary visualizer
  const renderPrimary = () => {
    switch (primaryType) {
      case 'tree':
        return <TreeVisualizer treeNodes={treeNodes} rootId={treeRootId} label={title} />;
      case 'graph':
        return <GraphVisualizer graphNodes={graphNodes} graphEdges={graphEdges} label={title} />;
      case 'linked_list':
        return <LinkedListVisualizer nodes={linkedListNodes} label={title} />;
      case 'dp_table':
        return (
          <DPTableVisualizer
            dpGrid={dpGrid}
            rowLabels={dpRowLabels}
            colLabels={dpColLabels}
            formula={dpFormula}
            label={title}
          />
        );
      case 'grid':
        return <GridMatrixVisualizer grid={grid} label={title} />;
      case 'intervals':
        return <IntervalVisualizer intervals={intervals} label={title} />;
      case 'stack':
      case 'queue':
        return (
          <div className="flex flex-col gap-4 w-full">
            {array && array.length > 0 && (
              <ArrayVisualizer array={array} pointers={pointers} label="Input Characters / Array" />
            )}
            <StackQueueVisualizer stack={stack} queue={queue} />
          </div>
        );
      case 'array':
      case 'two_pointers':
      case 'sliding_window':
      default:
        return (
          <div className="flex flex-col gap-4 w-full">
            <ArrayVisualizer
              array={array}
              secondaryArray={secondaryArray}
              pointers={pointers}
              window={slidingWindow}
              label={title}
            />
            {/* If there is a complementary hash map / set, show it below! */}
            {(hashMap && hashMap.length > 0 || hashSet && hashSet.length > 0) && (
              <HashMapVisualizer hashMap={hashMap} hashSet={hashSet} />
            )}
            {/* If there is a complementary stack/queue */}
            {(stack && stack.length > 0 || queue && queue.length > 0) && (
              <StackQueueVisualizer stack={stack} queue={queue} />
            )}
          </div>
        );
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      {renderPrimary()}
    </div>
  );
};
